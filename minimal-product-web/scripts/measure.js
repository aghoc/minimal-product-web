/* 피클 계열(또는 참고할) 페이지를 다시 측정할 때 브라우저 콘솔이나 자동화 도구에서 실행한다.
   돌려주는 값: 전역 설정, 스타일 조합별 빈도와 예시, hover/focus 규칙, 미디어쿼리, 키프레임.
   결과의 새 값은 references/tokens.md와 minimal-product.css에 반영하고 provenance.md의 측정일을 고친다. */
(() => {
  const skip = new Set(['SCRIPT', 'STYLE', 'path', 'svg', 'g', 'circle', 'rect', 'defs', 'use', 'IFRAME']);
  const sig = {};
  for (const e of document.body.querySelectorAll('*')) {
    if (skip.has(e.tagName)) continue;
    const c = getComputedStyle(e), b = e.getBoundingClientRect();
    if (b.width < 2 || b.height < 2) continue;
    const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const p = [e.tagName.toLowerCase(), `${c.fontSize}/${Math.round(parseFloat(c.lineHeight) * 10) / 10} w${c.fontWeight}`, c.color.replace(/ /g, ''),
      c.backgroundColor !== 'rgba(0, 0, 0, 0)' ? 'bg' + c.backgroundColor.replace(/ /g, '') : '', c.borderRadius !== '0px' ? 'r' + c.borderRadius : '',
      c.padding !== '0px' ? 'p' + c.padding : '', c.margin !== '0px' ? 'm' + c.margin : '', c.gap !== 'normal' ? 'gap' + c.gap : '',
      c.display.includes('grid') ? 'grid ' + c.gridTemplateColumns : '', c.maxWidth !== 'none' ? 'mw' + c.maxWidth : '',
      c.boxShadow !== 'none' ? 'sh' + c.boxShadow : '', c.transitionDuration !== '0s' ? 'tr' + c.transition : ''].filter(Boolean).join(' ');
    if (!(own || /bg|r\d|gap|grid|sh/.test(p))) continue;
    (sig[p] = sig[p] || { n: 0, ex: (e.innerText || '').trim().slice(0, 24).replace(/\n/g, '/'), box: `${Math.round(b.width)}x${Math.round(b.height)}@${Math.round(b.x)},${Math.round(b.y + scrollY)}` }).n++;
  }
  const states = [], media = {}, keyframes = {};
  const walk = (rules, m) => {
    for (const r of rules) {
      if (r.type === 4) { media[r.media.mediaText] = (media[r.media.mediaText] || 0) + 1; walk(r.cssRules, r.media.mediaText); continue; }
      if (r.type === 7) { keyframes[r.name] = [...r.cssRules].map(x => `${x.keyText}{${x.style.cssText}}`).join(' '); continue; }
      if (r.cssRules && !r.style) { walk(r.cssRules, m); continue; }
      if (r.selectorText && r.style && /:hover|:focus|:active|:disabled/.test(r.selectorText) && r.style.cssText) states.push(`${m ? '@' + m + ' ' : ''}${r.selectorText.slice(0, 70)}{${r.style.cssText.slice(0, 200)}}`);
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, ''); } catch (e) { /* 다른 출처 스타일시트 */ } }
  const b = getComputedStyle(document.body);
  return {
    url: location.href, viewport: [innerWidth, innerHeight], fontFamily: b.fontFamily, wordBreak: b.wordBreak, smoothing: b.webkitFontSmoothing,
    styles: Object.entries(sig).sort((x, y) => y[1].n - x[1].n).map(([k, v]) => `${k} ×${v.n} ${v.box} "${v.ex}"`),
    states: states.slice(0, 200), media, keyframes,
  };
})();
