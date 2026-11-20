#!/usr/bin/env python3
"""minimal-product-web 결과물 검사.

오류(종료 코드 1): 원본 사이트의 고유 자산을 연결했거나, 전역 규칙(minimal-product.css 또는 keep-all)이 빠진 경우
경고: 토큰 밖 색, 강조색으로 채운 버튼, 너무 굵은 글자, 글자 화살표, 접근성 누락 의심, 예시 문구·원본 브랜드 이름이 남은 경우

사용: python3 check_page.py <파일 또는 폴더> [...]
"""
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
CSS = HERE.parent / "assets" / "starter" / "minimal-product.css"
EXT = {".html", ".htm", ".css", ".jsx", ".tsx", ".vue", ".svelte"}
SKIP_FILES = {"minimal-product.css", "minimal-product.js", "gallery.html"}

FORBIDDEN = [
    (r"OpenAI\s*Sans", "OpenAI 고유 서체를 쓰고 있어요. 시스템 글꼴(SF)과 Pretendard로 바꿔 주세요."),
    (r"(?:cdn\.)?openai\.com/[^\s\"')]*\.(?:webp|png|jpe?g|svg|mp4|webm)|oaistatic\.com|oaiusercontent\.com", "OpenAI 자산 주소를 연결하고 있어요."),
    (r"pickle\.com/[^\s\"')]*\.(?:webp|png|jpe?g|svg|mp4|webm|glb|gif)", "pickle.com 자산(이미지·영상)을 연결하고 있어요."),
    (r"\bCritter\b", "피클 연구 글의 캐릭터 이름(Critter)이 있어요. 사용자 캐릭터로 바꿔 주세요."),
    (r"pickle-?logo|codex-?logo|openai-?logo|blossom", "원본 로고로 보이는 항목이 있어요. 사용자 로고로 바꿔 주세요."),
]
BRAND = re.compile(r"피클|\bPickle\b|\bCodex\b")
PLACEHOLDER = re.compile(r"루미|Lumi|example\.com|예시 (?:회사|스튜디오|랩|클라우드|메일|호텔)|Northwind|Initech|Umbrella")
GLYPH_ICON = re.compile(r">\s*[›‹→←»«▶▼]\s*<")
HEAVY = re.compile(r"font-weight\s*:\s*(?:700|800|900|bold)\b")
BLUE_BTN = re.compile(r"class=\"[^\"]*p-btn[^\"]*\"[^>]*style=\"[^\"]*background(?:-color)?\s*:\s*(?:#3c90ff|#0066cc|var\(--accent\)|var\(--link\))", re.I)
EXTRA_OK = {"fff", "ffffff", "000", "000000", "111", "333", "ccc"}


def palette():
    try:
        text = CSS.read_text(encoding="utf-8")
    except OSError:
        return set()
    return {h.lower() for h in re.findall(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b", text)} | EXTRA_OK


def files(args):
    for a in args:
        p = pathlib.Path(a)
        if p.is_dir():
            yield from (f for f in p.rglob("*") if f.suffix in EXT and f.name not in SKIP_FILES and "node_modules" not in f.parts)
        elif p.suffix in EXT:
            yield p


def main(args):
    if not args:
        print(__doc__)
        return 2
    pal = palette()
    errors = warnings = count = 0

    def warn(f, msg):
        nonlocal warnings
        print(f"경고 {f}: {msg}")
        warnings += 1

    for f in files(args):
        count += 1
        text = f.read_text(encoding="utf-8", errors="replace")
        for pat, msg in FORBIDDEN:
            if re.search(pat, text, re.I):
                print(f"오류 {f}: {msg}")
                errors += 1
        off = sorted({h.lower() for h in re.findall(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b", text)} - pal)
        if off:
            warn(f, f"토큰에 없는 색 {', '.join('#' + h for h in off[:8])} (그림이 아닌 UI라면 토큰으로 바꾸세요)")
        if BLUE_BTN.search(text):
            warn(f, "버튼을 파랑으로 채웠어요. 버튼은 검정(밝은 면)·흰색(다크)만 써요.")
        if HEAVY.search(text) and "p-legal" not in text:
            warn(f, "700 이상 굵기가 있어요. 제목은 590, 버튼은 510을 써요(법률 문서만 예외).")
        if GLYPH_ICON.search(text):
            warn(f, "글자로 만든 화살표가 있어요. SVG 아이콘(.p-icon)을 쓰세요.")
        for m in re.finditer(r"<button\b([^>]*)>\s*(<svg\b(?:(?!</button>).)*?</svg>)\s*</button>", text, re.S):
            if "aria-label" not in m.group(1):
                warn(f, "아이콘만 있는 버튼에 aria-label이 없어요.")
                break
        for m in re.finditer(r"<img\b[^>]*>", text):
            if "alt=" not in m.group(0):
                warn(f, "alt 없는 이미지가 있어요.")
                break
        if f.suffix in {".html", ".htm"} and "<html" in text:
            if "<html lang=" not in text:
                warn(f, "<html lang>이 없어요.")
            if "minimal-product.css" not in text and "keep-all" not in text:
                print(f"오류 {f}: minimal-product.css를 연결하지 않았고 word-break:keep-all도 없어요.")
                errors += 1
        if PLACEHOLDER.search(text):
            warn(f, "템플릿 예시 문구(루미, example.com, 예시 회사·로고 등)가 남아 있어요.")
        if BRAND.search(text):
            warn(f, "피클·Codex 이름이 보여요. 사용자 브랜드 페이지라면 지우세요(비교 설명이면 무시).")
    print(f"{count}개 파일 검사: 오류 {errors}, 경고 {warnings}")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
