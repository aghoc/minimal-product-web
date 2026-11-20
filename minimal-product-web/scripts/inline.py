#!/usr/bin/env python3
"""HTML이 연결한 minimal-product.css와 minimal-product.js를 파일 안으로 합쳐 한 파일로 만든다.

사용: python3 inline.py <입력.html> [출력.html]
출력을 생략하면 입력 파일을 덮어쓴다. CSS를 손으로 옮겨 적으면 규칙 순서가 바뀌어
버그가 생기므로, 한 파일이 필요하면 이 스크립트를 쓴다.
"""
import pathlib
import re
import sys


def main(args):
    if not args:
        print(__doc__)
        return 2
    src = pathlib.Path(args[0])
    dst = pathlib.Path(args[1]) if len(args) > 1 else src
    html = src.read_text(encoding="utf-8")
    assets = pathlib.Path(__file__).resolve().parent.parent / "assets" / "starter"

    def load(name):
        local = src.parent / name
        return (local if local.exists() else assets / name).read_text(encoding="utf-8")

    html, css = re.subn(r'<link\b[^>]*href="[^"]*minimal-product\.css"[^>]*>', lambda _: "<style>\n" + load("minimal-product.css") + "\n</style>", html)
    html, js = re.subn(r'<script\b[^>]*src="[^"]*minimal-product\.js"[^>]*>\s*</script>', lambda _: "<script>\n" + load("minimal-product.js") + "\n</script>", html)
    dst.write_text(html, encoding="utf-8")
    print(f"{dst}: minimal-product.css {css}개, minimal-product.js {js}개 합침")
    if not css:
        print("경고: minimal-product.css 연결을 찾지 못했어요.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
