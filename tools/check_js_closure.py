#!/usr/bin/env python3
"""JS import 閉包檢查：從站台全部 HTML 參照的 _astro/*.js 出發，
沿 import 圖展開至不動點，列出本地缺失的 chunk。

用法：python3 tools/check_js_closure.py <site目錄>
結束碼：0 = 無缺失；1 = 有缺失（逐行列出缺失檔名）。

注意：minified chunk 的 import 寫法是 import{...}from"./x.js"（無空白），
regex 必須容忍 import 後直接接 { 或引號，否則會漏掃整條相依鏈
（2026-12-14 速查表頁按鈕失效事故根因：漏抓 13 個 chunk）。

另：動態 import 的相依清單寫在 __vite__mapDeps 的 m.f=[...] 字串陣列裡
（"_astro/x.js" 形式），不在 import 語句中，必須一併掃描，否則會漏抓
search-modal-controller 等搜尋 chunk（2026-12-22 全站搜尋失效事故根因）。
locale 對照表（../locales/<語系>/*.json → import(`./x.js`)）只在該語系
載入，不納入閉包，避免把其他語系的 releases/ui chunk 誤報為缺失。
"""
import os
import re
import sys

IMPORT_RE = re.compile(r"""(?:from\s*|import\s*\(?\s*)["']\./([^"']+\.js)["']""")
MAPDEPS_RE = re.compile(r"""m\.f=\[([^\]]*)\]""")
MAPDEPS_ITEM_RE = re.compile(r""""_astro/([A-Za-z0-9_.\-]+\.js)\"""")
HTML_RE = re.compile(r"/_astro/([A-Za-z0-9_.\-]+\.js)")


def main(site):
    html_refs = set()
    for root, _dirs, files in os.walk(site):
        for f in files:
            if f.endswith(".html"):
                with open(os.path.join(root, f), encoding="utf-8", errors="ignore") as fh:
                    html_refs.update(HTML_RE.findall(fh.read()))
    seen, queue, missing = set(), list(html_refs), {}
    while queue:
        p = queue.pop()
        if p in seen:
            continue
        seen.add(p)
        path = os.path.join(site, "_astro", p)
        if not os.path.exists(path):
            missing.setdefault(p, []).append("HTML")
            continue
        with open(path, encoding="utf-8", errors="ignore") as fh:
            text = fh.read()
        refs = IMPORT_RE.findall(text)
        for arr in MAPDEPS_RE.findall(text):
            refs += MAPDEPS_ITEM_RE.findall(arr)
        for m in refs:
            if not os.path.exists(os.path.join(site, "_astro", m)):
                missing.setdefault(m, []).append(p)
            elif m not in seen:
                queue.append(m)
    print(f"closure: {len(seen)} missing: {len(missing)}")
    for m in sorted(missing):
        print(m)
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "site"))
