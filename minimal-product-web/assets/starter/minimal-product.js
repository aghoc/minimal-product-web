/* minimal-product-web 인터랙션. 속성으로 켠다(자세한 목록은 references/components.md 끝). 프레임워크에 옮길 때는 같은 data-* 속성을 유지한다. */
(() => {
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, el = d) => [...el.querySelectorAll(s)];
  const clamp = v => Math.max(0, Math.min(1, v));

  /* 상단바: 아래 섹션의 data-topbar(clear|light|dark)로 테마를 맞추고, data-autohide면 내려갈 때 숨긴다 */
  const topbar = d.querySelector('.p-topbar');
  const themed = $$('[data-topbar]');
  const zones = $$('[data-p-zone]');
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY, vh = innerHeight;
    if (topbar) {
      if (topbar.hasAttribute('data-autohide')) topbar.dataset.hidden = (y > lastY && y > vh * .6) ? 'true' : 'false';
      if (themed.length) {
        const probe = topbar.offsetHeight + 1;
        const cur = themed.find(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
        topbar.dataset.theme = cur ? cur.dataset.topbar : (topbar.dataset.default || 'light');
      }
    }
    lastY = y;
    // 배경 전환: data-p-zone 안의 [data-p-fade] 섹션이 화면에 들어오는 정도(0→1)를 --fade로
    zones.forEach(z => {
      const t = z.querySelector('[data-p-fade]');
      if (!t) return;
      z.style.setProperty('--fade', clamp((vh * .75 - t.getBoundingClientRect().top) / (vh * .5)));
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* 모바일 메뉴 */
  $$('[data-p-menu]').forEach(btn => {
    const panel = d.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open);
      panel.dataset.open = open;
    });
  });

  /* 드롭다운: [data-p-dropdown] 버튼 + aria-controls 메뉴 */
  $$('[data-p-dropdown]').forEach(btn => {
    const menu = d.getElementById(btn.getAttribute('aria-controls'));
    if (!menu) return;
    const close = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = menu.hidden;
      $$('.p-menu').forEach(m => { if (m !== menu) m.hidden = true; });
      menu.hidden = !open; btn.setAttribute('aria-expanded', open);
      if (open) { const f = menu.querySelector('a,button'); f && f.focus(); }
    });
    menu.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); btn.focus(); } });
    d.addEventListener('click', e => { if (!menu.contains(e.target)) close(); });
  });

  /* 스크롤 등장 */
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
    $$('.p-reveal').forEach(el => io.observe(el));
  } else $$('.p-reveal').forEach(el => el.classList.add('is-in'));

  /* FAQ 아코디언 */
  $$('.p-faq__q').forEach(q => q.addEventListener('click', () => {
    const item = q.closest('.p-faq__item'), open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open); q.setAttribute('aria-expanded', open);
  }));

  /* 기능 알약 캐러셀: [data-p-pills] 안의 .p-pills__track */
  $$('[data-p-pills]').forEach(box => {
    const track = box.querySelector('.p-pills__track'), pills = [...track.children];
    const DURATION = +box.dataset.pPills || 3200;
    let idx = 0, start = performance.now();
    const center = i => {
      const p = pills[i];
      track.style.transform = `translateX(${box.clientWidth / 2 - (p.offsetLeft + p.offsetWidth / 2)}px)`;
      pills.forEach((el, k) => { el.classList.toggle('is-current', k === i); el.setAttribute('aria-pressed', k === i); });
    };
    pills.forEach((p, i) => p.addEventListener('click', () => { idx = i; start = performance.now(); center(idx); }));
    const tick = now => {
      const t = (now - start) / DURATION;
      if (t >= 1) { idx = (idx + 1) % pills.length; start = now; center(idx); }
      pills[idx].style.setProperty('--progress', reduce ? 1 : clamp(t));
      requestAnimationFrame(tick);
    };
    center(0); addEventListener('resize', () => center(idx));
    reduce ? pills[0].style.setProperty('--progress', 1) : requestAnimationFrame(tick);
  });

  /* 탭: role=tablist 안의 role=tab 버튼, aria-controls로 패널 연결 */
  $$('[role=tablist]').forEach(list => {
    const tabs = $$('[role=tab]', list);
    const select = t => tabs.forEach(x => {
      const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      const p = d.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { const nx = tabs[(i + n + tabs.length) % tabs.length]; select(nx); nx.focus(); }
      });
    });
  });

  /* 대화상자: [data-p-open="id"]가 <dialog class="p-dialog" id>를 연다. [data-p-close]로 닫는다 */
  $$('[data-p-open]').forEach(b => b.addEventListener('click', () => { const dl = d.getElementById(b.dataset.pOpen); dl && dl.showModal(); }));
  $$('[data-p-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
  $$('dialog.p-dialog').forEach(dl => dl.addEventListener('click', e => { if (e.target === dl) dl.close(); }));

  /* 토스트 */
  window.pToast = (msg, ms = 2400) => {
    let box = d.querySelector('.p-toasts');
    if (!box) { box = d.createElement('div'); box.className = 'p-toasts'; box.setAttribute('role', 'status'); d.body.appendChild(box); }
    const t = d.createElement('div'); t.className = 'p-toast'; t.textContent = msg; box.appendChild(t);
    setTimeout(() => t.remove(), ms);
  };
  $$('[data-p-toast]').forEach(b => b.addEventListener('click', () => pToast(b.dataset.pToast)));

  /* 복사 */
  $$('[data-p-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.pCopy); pToast('복사했어요'); } catch (e) { pToast('복사하지 못했어요'); }
  }));

  /* 도움말 검색: [data-p-search] 상자 안 input + .p-searchpanel. 글 목록은 <script type="application/json" id="p-search-index">[{"t","m","u"}]</script> */
  const indexEl = d.getElementById('p-search-index');
  const index = indexEl ? JSON.parse(indexEl.textContent) : [];
  $$('[data-p-search]').forEach(box => {
    const input = box.querySelector('input'), panel = box.querySelector('.p-searchpanel');
    if (!input || !panel) return;
    let active = -1;
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const render = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { panel.hidden = true; return; }
      const hits = index.filter(x => (x.t + ' ' + x.m).toLowerCase().includes(q)).slice(0, 8);
      active = -1;
      panel.innerHTML = hits.length
        ? '<ul role="listbox">' + hits.map(h => `<li role="option"><a href="${esc(h.u)}"><b>${esc(h.t)}</b><small>${esc(h.m)}</small></a></li>`).join('') + '</ul>'
        : '<p class="p-searchpanel__empty">찾는 글이 없어요. 다른 말로 검색해 보세요.</p>';
      panel.hidden = false;
    };
    input.addEventListener('input', render);
    input.addEventListener('focus', render);
    input.addEventListener('keydown', e => {
      const links = $$('a', panel);
      if (e.key === 'Escape') { panel.hidden = true; return; }
      if (!links.length || !['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'Enter') { (links[active] || links[0]).click(); return; }
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle('is-active', i === active));
    });
    d.addEventListener('click', e => { if (!box.contains(e.target)) panel.hidden = true; });
  });
})();
