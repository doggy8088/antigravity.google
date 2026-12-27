#!/usr/bin/env python3
"""Apply zh-TW translations to the mirrored antigravity.google site (v2).

Uses HTMLParser for both extraction-compatible chunking and faithful
reconstruction (get_starttag_text preserves tags byte-for-byte).

Per HTML file:
  1. Remove inline locale-detection scripts (contain 'antigravity_locale').
  2. Remove the data-i18n-pending hiding <style> block.
  3. Remove language-selector elements (data-language-selector).
  4. Translate text chunks + whitelisted attributes via translation dict.
  5. Strip data-i18n-source attributes.
  6. <html lang="en"> -> <html lang="zh-TW">.
  7. Translate JSON-LD headline/description; rewrite self URLs to new domain.
  8. Rewrite canonical / og:url / og:image to the new domain (except /api/).
"""
import os, re, json, html as htmllib, sys
from html.parser import HTMLParser

BASE = os.path.dirname(os.path.abspath(__file__))
SITE = os.environ.get('APPLY_SITE', os.path.join(BASE, 'site'))
I18N = os.path.join(BASE, 'i18n')
NEW_DOMAIN = 'https://antigravity.gh.miniasp.com'
OLD_DOMAIN = 'https://antigravity.google'

SKIP_TAGS = {'script', 'style', 'code', 'pre', 'textarea', 'kbd', 'samp', 'noscript'}
VOID_ELEMENTS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
                 'link', 'meta', 'param', 'source', 'track', 'wbr',
                 'circle', 'ellipse', 'line', 'path', 'polygon', 'polyline',
                 'rect', 'stop', 'use'}
ATTR_KEYS = ('alt', 'title', 'placeholder', 'aria-label', 'aria-placeholder')
META_NAMES = ('description', 'og:title', 'og:description', 'twitter:title',
              'twitter:description', 'og:site_name')

# ---------- load translations ----------
import glob as _glob
tr = {}
_shard_ids = sorted({os.path.basename(p).split('.')[0]
                     for p in _glob.glob(os.path.join(I18N, 'shard_*.en.json'))})
for _sid in _shard_ids:
    _n = int(_sid.split('_')[1])
    en_items = {x['id']: x['en'] for x in
                json.load(open(os.path.join(I18N, f'shard_{_n:02d}.en.json'), encoding='utf-8'))}
    for item in json.load(open(os.path.join(I18N, f'shard_{_n:02d}.zh.json'), encoding='utf-8')):
        en = en_items.get(item['id'])
        if en is not None:
            tr[en] = item['zh']
print(f'loaded {len(tr)} translations', flush=True)

untranslated = set()

def lookup(s):
    key = s.strip()
    if not key:
        return None
    if key in tr:
        return tr[key]
    if len(key) > 1 and re.search(r'[a-zA-Z]', key):
        untranslated.add(key)
    return None

def zh_text(s):
    t = lookup(s)
    if t is None:
        return s
    t = htmllib.escape(htmllib.unescape(t), quote=False)
    lead = s[:len(s) - len(s.lstrip())]
    trail = s[len(s.rstrip()):]
    return lead + t + trail

ATTR_RE = re.compile(r'''([a-zA-Z_:][a-zA-Z0-9_:.\-]*)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+))?''')

def process_starttag_text(tag, raw):
    """Translate whitelisted attrs, strip data-i18n-source, rewrite self-domain URLs."""
    out = []
    last = 0
    changed = False
    is_meta = tag == 'meta'
    # pre-parse attrs for meta name/property
    attrs = {}
    for am in ATTR_RE.finditer(raw):
        v = am.group(2)
        attrs[am.group(1).lower()] = (v[1:-1] if v and v[0] in '"\'' else v)
    meta_desc = is_meta and (attrs.get('name') or attrs.get('property') or '').lower() in META_NAMES
    is_input = tag == 'input'
    for am in ATTR_RE.finditer(raw):
        name = am.group(1)
        lname = name.lower()
        val = am.group(2)
        if lname == 'data-i18n-source':
            out.append(raw[last:am.start()])
            last = am.end()
            if out and out[-1].endswith(' '):
                out[-1] = out[-1][:-1]
            changed = True
            continue
        new_val = None
        if val is not None:
            q = val[0] if val and val[0] in '"\'' else ''
            inner = val[1:-1] if q else val
            if inner and lname in ATTR_KEYS and re.search(r'[a-zA-Z]', inner):
                t = lookup(inner)
                if t is not None:
                    new_val = q + htmllib.escape(htmllib.unescape(t), quote=True) + q
            elif meta_desc and lname == 'content' and inner and re.search(r'[a-zA-Z]', inner):
                t = lookup(inner)
                if t is not None:
                    new_val = q + htmllib.escape(htmllib.unescape(t), quote=True) + q
            elif is_input and lname == 'value' and inner and re.search(r'[a-zA-Z]', inner):
                t = lookup(inner)
                if t is not None:
                    new_val = q + htmllib.escape(htmllib.unescape(t), quote=True) + q
            elif lname in ('href', 'content', 'src') and inner and OLD_DOMAIN in inner and '/api/' not in inner:
                new_val = q + inner.replace(OLD_DOMAIN, NEW_DOMAIN) + q
        if new_val is not None:
            out.append(raw[last:am.start()])
            out.append(name + '=' + new_val)
            last = am.end()
            changed = True
    if changed:
        out.append(raw[last:])
        return ''.join(out)
    return raw

class Translator(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.out = []
        self.stack = []       # open tag names
        self.skip_depth = 0
        self.notranslate_depth = 0
        self.langsel_depth = None

    # -- helpers --
    def _in_skip(self):
        return self.skip_depth > 0 or self.notranslate_depth > 0 or self.langsel_depth is not None

    # -- events --
    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        raw = self.get_starttag_text()
        if self.langsel_depth is not None:
            if t not in VOID_ELEMENTS:
                self.stack.append((t, False))
            return
        if raw and 'data-language-selector' in raw.lower():
            self.langsel_depth = len(self.stack)
            if t not in VOID_ELEMENTS:
                self.stack.append((t, False))
            return
        d = dict(attrs)
        self.out.append(process_starttag_text(t, raw))
        if t not in VOID_ELEMENTS:
            self.stack.append((t, d.get('translate') == 'no'))
        if t in SKIP_TAGS:
            self.skip_depth += 1
        if d.get('translate') == 'no':
            self.notranslate_depth += 1

    def handle_startendtag(self, tag, attrs):
        t = tag.lower()
        raw = self.get_starttag_text()
        if self.langsel_depth is not None:
            return
        if raw and 'data-language-selector' in raw.lower():
            return
        self.out.append(process_starttag_text(t, raw))

    def handle_endtag(self, tag):
        t = tag.lower()
        if self.langsel_depth is not None:
            if self.stack and self.stack[-1][0] == t:
                self.stack.pop()
            if len(self.stack) == self.langsel_depth:
                self.langsel_depth = None
            return
        self.out.append(f'</{tag}>')
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == t:
                _, was_no = self.stack.pop(i)
                if was_no:
                    self.notranslate_depth = max(0, self.notranslate_depth - 1)
                break
        if t in SKIP_TAGS:
            self.skip_depth = max(0, self.skip_depth - 1)

    def handle_data(self, data):
        if self.langsel_depth is not None:
            return  # drop everything inside language selector
        if self.skip_depth > 0 or self.notranslate_depth > 0:
            self.out.append(data)
            return
        s = data.strip()
        if not s or not re.search(r'[a-zA-Z]', s) or len(s) < 2:
            self.out.append(data)
            return
        self.out.append(zh_text(data))

    def handle_entityref(self, name):
        if self.langsel_depth is None:
            self.out.append(f'&{name};')

    def handle_charref(self, name):
        if self.langsel_depth is None:
            self.out.append(f'&#{name};')

    def handle_comment(self, data):
        if self.langsel_depth is None:
            self.out.append(f'<!--{data}-->')

    def handle_decl(self, decl):
        if self.langsel_depth is None:
            self.out.append(f'<!{decl}>')

    def handle_pi(self, data):
        if self.langsel_depth is None:
            self.out.append(f'<?{data}>')

    def unknown_decl(self, data):
        if self.langsel_depth is None:
            self.out.append(f'<![{data}]>')

def fix_json_ld(m):
    try:
        d = json.loads(m.group(1))
    except Exception:
        return m.group(0)
    def walk(o):
        if isinstance(o, dict):
            for k, v in list(o.items()):
                if k in ('headline', 'description', 'name') and isinstance(v, str) and re.search(r'[a-zA-Z]', v):
                    t = tr.get(v.strip())
                    if t:
                        o[k] = t
                elif k in ('url', '@id') and isinstance(v, str) and OLD_DOMAIN in v:
                    o[k] = v.replace(OLD_DOMAIN, NEW_DOMAIN)
                else:
                    walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(d)
    return '<script type="application/ld+json">' + json.dumps(d, ensure_ascii=False) + '</script>'

def process_html(path):
    html = open(path, encoding='utf-8').read()
    html = re.sub(r'<script(?![^>]*src=)[^>]*>(?:(?!</script>).)*?antigravity_locale(?:(?!</script>).)*?</script>',
                  '', html, flags=re.S)
    html = re.sub(r'<style[^>]*>\s*html\[data-i18n-pending(?:(?!</style>).)*?</style>',
                  '', html, flags=re.S)
    t = Translator()
    t.feed(html)
    t.close()
    out = ''.join(t.out)
    # structural sanity: never emit corrupted output
    for marker in ('</head>', '</body>', '<title'):
        if (marker in html) != (marker in out):
            raise RuntimeError(f'structure check failed for {marker}')
    if abs(len(out) - len(html)) > len(html) * 0.6:
        raise RuntimeError('output length deviates too much')
    html = out
    html = re.sub(r'<html([^>]*)\slang="en"', r'<html\1 lang="zh-TW"', html, count=1)
    html = re.sub(r"<html([^>]*)\slang='en'", r"<html\1 lang='zh-TW'", html, count=1)
    html = re.sub(r'<script type="application/ld\+json">(.*?)</script>', fix_json_ld, html, flags=re.S)
    return html

def main():
    n = 0
    for root, dirs, files in os.walk(SITE):
        for f in files:
            if f.endswith('.html'):
                p = os.path.join(root, f)
                try:
                    new = process_html(p)
                except Exception as e:
                    print('ERR', p, e)
                    continue
                open(p, 'w', encoding='utf-8').write(new)
                n += 1
    print('processed', n, 'files')
    print('untranslated distinct:', len(untranslated))
    for s in sorted(untranslated)[:25]:
        print('  ??', s[:90].replace('\n', ' '))

if __name__ == '__main__':
    main()
