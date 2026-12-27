#!/usr/bin/env python3
"""Post-processing fixes for the translated antigravity mirror (site_v2).

Byte-preserving (HTMLParser, like apply_translation.py):
1. antigravity.gh.miniasp.com.com -> antigravity.google.com
2. Remove language switcher: docs-lang-wrapper divs + all LanguageSelector <script> tags
3. Localize English dates "Mon D, YYYY" -> "YYYY年M月D日"
4. translate="no" marketing copy: dict lookup replacement (also try html.unescape'd key)
5. Copy zh-tw-fixes.css into site_v2/_astro/ and inject a relative <link> before </head>
"""
import os, re, sys, json, glob, html as htmllib, shutil
from html.parser import HTMLParser

BASE = os.path.dirname(os.path.abspath(__file__))
SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(BASE, 'site_v2')

# full translation dict (incl. new shards)
tr = {}
for p in sorted(glob.glob(os.path.join(BASE, 'i18n', 'shard_*.en.json'))):
    n = int(os.path.basename(p).split('_')[1].split('.')[0])
    en_items = {x['id']: x['en'] for x in json.load(open(p, encoding='utf-8'))}
    zh_path = os.path.join(BASE, 'i18n', f'shard_{n:02d}.zh.json')
    if not os.path.exists(zh_path):
        continue
    for item in json.load(open(zh_path, encoding='utf-8')):
        en = en_items.get(item['id'])
        if en is not None:
            tr[en] = item['zh']
print(f'loaded {len(tr)} translations for post-processing', flush=True)

MONTHS = {'Jan': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4, 'May': 5, 'Jun': 6,
          'Jul': 7, 'Aug': 8, 'Sep': 9, 'Oct': 10, 'Nov': 11, 'Dec': 12}
DATE_RE = re.compile(r'\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})\b')

VOID_ELEMENTS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
                 'link', 'meta', 'param', 'source', 'track', 'wbr',
                 'circle', 'ellipse', 'line', 'path', 'polygon', 'polyline',
                 'rect', 'stop', 'use'}

stats = {'files': 0, 'domain_fix': 0, 'langsel_script': 0, 'lang_wrapper': 0,
         'dates': 0, 'notrans': 0, 'css_link': 0}

css_src = os.path.join(BASE, 'site', '_astro', 'zh-tw-fixes.css')
css_dst = os.path.join(SITE, '_astro', 'zh-tw-fixes.css')
if os.path.exists(css_src):
    shutil.copy2(css_src, css_dst)


class PostProcessor(HTMLParser):
    def __init__(self, css_rel):
        super().__init__(convert_charrefs=False)
        self.out = []
        self.css_rel = css_rel
        self.stack = []
        self.drop_depth = None      # inside docs-lang-wrapper div
        self.langsel_depth = None   # inside LanguageSelector script
        self.notrans_stack = []     # open translate="no" tags
        self.link_done = False

    def _dropping(self):
        return self.drop_depth is not None or self.langsel_depth is not None

    def handle_starttag(self, tag, attrs):
        t = tag.lower()
        raw = self.get_starttag_text()
        if self._dropping():
            if t not in VOID_ELEMENTS:
                self.stack.append(t)
            return
        if t == 'div' and 'docs-lang-wrapper' in raw:
            self.drop_depth = len(self.stack)
            stats['lang_wrapper'] += 1
            if t not in VOID_ELEMENTS:
                self.stack.append(t)
            return
        if t == 'script' and 'LanguageSelector' in raw:
            self.langsel_depth = len(self.stack)
            stats['langsel_script'] += 1
            if t not in VOID_ELEMENTS:
                self.stack.append(t)
            return
        self.out.append(raw)
        if t not in VOID_ELEMENTS:
            self.stack.append(t)
        if dict(attrs).get('translate') == 'no':
            self.notrans_stack.append(t)

    def handle_startendtag(self, tag, attrs):
        if self._dropping():
            return
        self.out.append(self.get_starttag_text())

    def handle_endtag(self, tag):
        t = tag.lower()
        if self._dropping():
            if self.stack and self.stack[-1] == t:
                self.stack.pop()
            if self.drop_depth is not None and len(self.stack) == self.drop_depth:
                self.drop_depth = None
            if self.langsel_depth is not None and len(self.stack) == self.langsel_depth:
                self.langsel_depth = None
            return
        if t == 'head' and not self.link_done and self.css_rel:
            self.out.append(f'<link rel="stylesheet" href="{self.css_rel}">')
            self.link_done = True
            stats['css_link'] += 1
        self.out.append(f'</{tag}>')
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i] == t:
                self.stack.pop(i)
                break
        for i in range(len(self.notrans_stack) - 1, -1, -1):
            if self.notrans_stack[i] == t:
                del self.notrans_stack[i]
                break

    def handle_data(self, data):
        if self._dropping():
            return
        if self.notrans_stack:
            key = data.strip()
            if key:
                t = tr.get(key) or tr.get(htmllib.unescape(key))
                if t is not None:
                    lead = data[:len(data) - len(data.lstrip())]
                    trail = data[len(data.rstrip()):]
                    data = lead + htmllib.escape(htmllib.unescape(t), quote=False) + trail
                    stats['notrans'] += 1
        self.out.append(data)

    def handle_entityref(self, name):
        if not self._dropping():
            self.out.append(f'&{name};')

    def handle_charref(self, name):
        if not self._dropping():
            self.out.append(f'&#{name};')

    def handle_comment(self, data):
        if not self._dropping():
            self.out.append(f'<!--{data}-->')

    def handle_decl(self, decl):
        if not self._dropping():
            self.out.append(f'<!{decl}>')

    def handle_pi(self, data):
        if not self._dropping():
            self.out.append(f'<?{data}?>')

    def unknown_decl(self, data):
        if not self._dropping():
            self.out.append(f'<![{data}]>')


def process_file(p):
    raw = open(p, encoding='utf-8').read()
    orig = raw
    if 'antigravity.gh.miniasp.com.com' in raw:
        stats['domain_fix'] += raw.count('antigravity.gh.miniasp.com.com')
        raw = raw.replace('antigravity.gh.miniasp.com.com', 'antigravity.google.com')

    def _date(m):
        stats['dates'] += 1
        return f"{m.group(3)}年{MONTHS[m.group(1)]}月{int(m.group(2))}日"
    raw = DATE_RE.sub(_date, raw)

    # skip css link injection if already present
    css_rel = None
    if 'zh-tw-fixes.css' not in raw:
        css_rel = os.path.relpath(css_dst, os.path.dirname(p)).replace(os.sep, '/')
    pp = PostProcessor(css_rel)
    pp.feed(raw)
    pp.close()
    out = ''.join(pp.out)
    for marker in ('</head>', '</body>', '<title'):
        if (marker in raw) != (marker in out):
            raise RuntimeError(f'structure check failed for {marker} in {p}')
    if out != orig:
        open(p, 'w', encoding='utf-8').write(out)
    stats['files'] += 1


for root, dirs, files in os.walk(SITE):
    for f in files:
        if f.endswith('.html'):
            process_file(os.path.join(root, f))

print(stats)
