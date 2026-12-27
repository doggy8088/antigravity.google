#!/usr/bin/env python3
"""Regenerate .md files for pages with markdown-dropdown-wrapper.

For each such page: take <main> content, remove nav/aside/script/style/
button/form and markdown-dropdown / subnav-bar UI elements, convert to
Markdown (headings/paragraphs/lists/tables/code blocks), save to the
data-pathname path + ".md" (trailing '/' stripped).
"""
import os, re, sys
from bs4 import BeautifulSoup, NavigableString, Tag

BASE = os.path.dirname(os.path.abspath(__file__))
SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(BASE, 'site_v2')

DROP_TAGS = {'nav', 'aside', 'script', 'style', 'button', 'form', 'noscript',
             'select', 'input', 'svg'}
DROP_CLASS_RES = [re.compile(r'markdown-dropdown'), re.compile(r'subnav-bar'),
                  re.compile(r'dropdown'), re.compile(r'language-selector'),
                  re.compile(r'share-buttons'), re.compile(r'newsletter')]


def is_drop(el):
    if isinstance(el, Tag):
        if el.name in DROP_TAGS:
            return True
        cls = ' '.join(el.get('class', []))
        if any(r.search(cls) for r in DROP_CLASS_RES):
            return True
    return False


def inline_text(el):
    """Render inline content of an element to markdown-ish text."""
    parts = []
    for node in el.children:
        parts.append(inline_node(node))
    return ''.join(parts)


def inline_node(node):
    if isinstance(node, NavigableString):
        return re.sub(r'\s+', ' ', str(node))
    if not isinstance(node, Tag):
        return ''
    if is_drop(node):
        return ''
    t = node.name
    if t in ('strong', 'b'):
        inner = inline_text(node).strip()
        return f'**{inner}**' if inner else ''
    if t in ('em', 'i'):
        inner = inline_text(node).strip()
        return f'*{inner}*' if inner else ''
    if t == 'code':
        return f"`{node.get_text()}`"
    if t == 'a':
        inner = inline_text(node).strip()
        href = node.get('href', '')
        if not inner:
            return ''
        return f'[{inner}]({href})' if href else inner
    if t == 'img':
        return f"![{node.get('alt', '')}]({node.get('src', '')})"
    if t == 'br':
        return '\n'
    return inline_text(node)


def block(el, out, indent=0):
    if isinstance(el, NavigableString):
        s = re.sub(r'\s+', ' ', str(el)).strip()
        if s:
            out.append(' ' * indent + s)
        return
    if not isinstance(el, Tag) or is_drop(el):
        return
    t = el.name
    if t in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
        lvl = int(t[1])
        txt = inline_text(el).strip()
        if txt:
            out.append('#' * lvl + ' ' + txt)
            out.append('')
    elif t == 'p':
        txt = inline_text(el).strip()
        if txt:
            out.append(txt)
            out.append('')
    elif t == 'pre':
        code = el.find('code')
        txt = code.get_text() if code else el.get_text()
        lang = ''
        if code:
            for c in code.get('class', []):
                m = re.match(r'language-(\w+)', c)
                if m:
                    lang = m.group(1)
        out.append(f'```{lang}')
        out.append(txt.rstrip('\n'))
        out.append('```')
        out.append('')
    elif t == 'ul':
        for li in el.find_all('li', recursive=False):
            li_text = inline_text(li).strip()
            if li_text:
                out.append('- ' + li_text)
        out.append('')
    elif t == 'ol':
        for i, li in enumerate(el.find_all('li', recursive=False), 1):
            li_text = inline_text(li).strip()
            if li_text:
                out.append(f'{i}. ' + li_text)
        out.append('')
    elif t == 'table':
        rows = []
        for tr in el.find_all('tr'):
            cells = [inline_text(c).strip() for c in tr.find_all(['th', 'td'])]
            rows.append(cells)
        if rows:
            out.append('| ' + ' | '.join(rows[0]) + ' |')
            out.append('| ' + ' | '.join(['---'] * len(rows[0])) + ' |')
            for r in rows[1:]:
                out.append('| ' + ' | '.join(r) + ' |')
            out.append('')
    elif t == 'blockquote':
        txt = inline_text(el).strip()
        if txt:
            out.append('> ' + txt)
            out.append('')
    elif t == 'hr':
        out.append('---')
        out.append('')
    elif t in ('div', 'section', 'article', 'main', 'li', 'td', 'th', 'span',
              'header', 'footer'):
        for child in el.children:
            block(child, out, indent)
    else:
        txt = inline_text(el).strip()
        if txt:
            out.append(txt)
            out.append('')


def convert_page(path, md_path):
    soup = BeautifulSoup(open(path, encoding='utf-8').read(), 'html.parser')
    main = soup.find('main')
    if main is None:
        return False
    out = []
    for child in main.children:
        block(child, out)
    # collapse 3+ blank lines
    text = '\n'.join(out)
    text = re.sub(r'\n{3,}', '\n\n', text).strip() + '\n'
    os.makedirs(os.path.dirname(md_path), exist_ok=True)
    open(md_path, 'w', encoding='utf-8').write(text)
    return True


def main():
    n = 0
    for root, dirs, files in os.walk(SITE):
        for f in files:
            if f != 'index.html':
                continue
            p = os.path.join(root, f)
            soup = BeautifulSoup(open(p, encoding='utf-8').read(), 'html.parser')
            if not soup.find(class_='markdown-dropdown-wrapper'):
                continue
            pn = None
            for el in soup.find_all(attrs={'data-pathname': True}):
                pn = el.get('data-pathname')
                break
            if not pn:
                print('no data-pathname:', p)
                continue
            md_rel = pn.strip('/') + '.md'
            if not md_rel or md_rel == '.md':
                md_rel = 'index.md'
            md_path = os.path.join(SITE, md_rel)
            if convert_page(p, md_path):
                n += 1
    print('generated .md files:', n)


if __name__ == '__main__':
    main()
