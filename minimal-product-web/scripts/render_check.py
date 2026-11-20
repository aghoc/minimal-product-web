#!/usr/bin/env python3
"""설치된 Chrome으로 페이지를 렌더링해 스크린샷을 찍고 넘침과 JS 오류를 확인한다.

사용: python3 render_check.py <파일.html> [출력 폴더]
결과: 1280px, 실제 375px 스크린샷 PNG와 검사 결과 출력.
Chrome이 없거나 실행이 막히면 그 사실을 알리고 끝낸다. 그 경우 사용자에게 확인을 부탁한다.
"""
import html as htmlmod
import json
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

CANDIDATES = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
]
PROBE = """<script>window.__e=[];addEventListener("error",function(e){__e.push(e.message)});
addEventListener("load",function(){setTimeout(function(){var d=document.documentElement,bad=[];
document.querySelectorAll("body *").forEach(function(e){var b=e.getBoundingClientRect();
if(b.right>innerWidth+1&&b.width>0&&getComputedStyle(e).position!=="fixed"&&!e.closest(".p-scroll,.p-tablebox,.p-tabs,.p-localnav__links,.p-pills,pre,.p-zone__backdrop,.p-footer,.p-hero__frame,.p-app__side"))bad.push(String(e.className||e.tagName).slice(0,30))});
parent.postMessage(JSON.stringify({w:innerWidth,sw:d.scrollWidth,bad:bad.slice(0,6),err:__e}),"*")},400)});</script>"""


def main(args):
    if not args:
        print(__doc__)
        return 2
    page = pathlib.Path(args[0]).resolve()
    out = pathlib.Path(args[1]).resolve() if len(args) > 1 else page.parent
    out.mkdir(parents=True, exist_ok=True)
    chrome = next((c for c in CANDIDATES if pathlib.Path(c).exists()), shutil.which("google-chrome") or shutil.which("chromium"))
    if not chrome:
        print("Chrome을 찾지 못했어요. 화면 확인을 사용자에게 부탁하세요.")
        return 3
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        base = [chrome, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--allow-file-access-from-files",
                "--force-prefers-reduced-motion", f"--user-data-dir={tmp / 'p'}", "--virtual-time-budget=2500"]

        def run(*a):
            return subprocess.run(base + list(a), capture_output=True, text=True, timeout=120)

        text = page.read_text(encoding="utf-8")
        probed = page.parent / f".render_probe_{page.name}"
        probed.write_text(text.replace("</body>", PROBE + "</body>"), encoding="utf-8")
        try:
            status = 0
            for width in (1280, 375):
                wrap = tmp / f"w{width}.html"
                wrap.write_text(
                    f'<!doctype html><body style="margin:0"><iframe src="file://{probed}" width="{width}" height="1800" style="border:0;display:block"></iframe>'
                    '<pre id="__r" style="display:none"></pre><script>addEventListener("message",function(e){document.getElementById("__r").textContent=e.data})</script></body>',
                    encoding="utf-8")
                # 창의 최소 폭 제한을 피하려고 iframe 안에서 렌더링한다. 미디어쿼리는 iframe 폭을 따른다
                window = f"--window-size={max(width, 500)},1800"
                dom = run(window, "--dump-dom", f"file://{wrap}").stdout
                m = re.search(r'<pre id="__r"[^>]*>(.*?)</pre>', dom, re.S)
                png = out / f"{page.stem}-{width}.png"
                run(window, f"--screenshot={png}", f"file://{wrap}")
                if not m or not m.group(1):
                    print(f"{width}px: 결과를 읽지 못했어요. 페이지 스크립트를 확인하세요. 스크린샷 {png}")
                    status = 1
                    continue
                r = json.loads(htmlmod.unescape(m.group(1)))
                over = r["sw"] > r["w"] + 1 or r["bad"]
                print(f"{width}px: {'넘침 ' + str(r['bad']) if over else '넘침 없음'}, JS 오류 {len(r['err'])}개, 스크린샷 {png}")
                for e in r["err"]:
                    print("  JS:", e)
                if over or r["err"]:
                    status = 1
            return status
        finally:
            probed.unlink(missing_ok=True)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
