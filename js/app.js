/* ILUMI STYLUS+ — Manual de instalação
   Navegação por hash: #inicio · #4x2 · #4x2-3 (vai para a etapa 3) · #4x4 · #monobloco · #tresd · #anel
   As etapas ficam empilhadas e passam rolando a tela; a barra fixa mostra a etapa atual.
   Sem frameworks. O conteúdo vem de js/data.js. */
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ICO = {
    zoom: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5"/></svg>',
    full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    cube: '<svg class="cube" viewBox="0 0 24 24"><path d="M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5 M12 12v10"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M12 3v9M8 7.5v5.5M16 6v7M20 9.5V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-5-2.7L4 13"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>'
  };

  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('stylus:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('stylus:' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
  };

  /* O visualizador oficial aceita iframe. Quando o próprio manual está dentro de
     outro frame (pré-visualização), mostra só o botão de nova aba. */
  let framed = true;
  try { framed = window.self !== window.top; } catch (e) { /* frame de outro domínio */ }
  const CAN_EMBED = !framed && !/claude|anthropic/i.test(location.hostname);
  /* iPhone não tem tela cheia para elementos que não sejam vídeo */
  const CAN_FS = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

  /* ---------- início ---------- */
  $('#modes').innerHTML = MODOS.map((m) => `
    <a class="mode" href="#${m.id}">
      <span class="art"><img src="${esc(m.capa)}" alt="Desenho técnico: ${esc(m.resumo)}" loading="lazy"></span>
      <span class="txt">
        <span class="n">${m.num}</span>
        <h3>${esc(m.titulo)}</h3>
        <p>${esc(m.resumo)}</p>
        <span class="pill go">Ver instalação ${ICO.arrow}</span>
      </span>
    </a>`).join('');

  const gal = $('#gal');
  gal.innerHTML = FOTOS.map((f) => `<figure><img loading="lazy" src="${esc(f.src)}" alt="Placa STYLUS+" width="300" height="300"></figure>`).join('');
  gal.querySelectorAll('img').forEach((img) => img.addEventListener('error', () => {
    img.closest('figure').remove();
    if (!gal.children.length) $('#galWrap').hidden = true;
  }));
  const galStep = (d) => gal.scrollBy({ left: d * (gal.querySelector('figure')?.offsetWidth + 16 || 300), behavior: 'smooth' });
  $('#galPrev').addEventListener('click', () => galStep(-1));
  $('#galNext').addEventListener('click', () => galStep(1));

  $('#vistas').innerHTML = VIEWER.vistas.map((v) => `<li class="${/anel/i.test(v) ? 'hl' : ''}">${esc(v)}</li>`).join('');
  $('[data-scroll]').addEventListener('click', (e) => { e.preventDefault(); $('#escolha').scrollIntoView({ behavior: 'smooth' }); });

  /* ---------- visualizador 3D ---------- */
  function fullscreen(el) {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      return;
    }
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) { try { const p = req.call(el); if (p && p.catch) p.catch(() => {}); } catch (e) { /* não suportado */ } }
  }

  function embed(box) {
    box.innerHTML = `
      <iframe src="${VIEWER.url}" title="Visualizador 3D STYLUS+" allow="fullscreen; xr-spatial-tracking; accelerometer; gyroscope" allowfullscreen></iframe>
      <button class="shield" type="button" aria-label="Ativar o visualizador 3D"><span>${ICO.hand} Toque para girar em 3D</span></button>
      <div class="v-bar">
        ${CAN_FS ? `<button type="button" aria-label="Tela cheia" data-fs>${ICO.full}</button>` : ''}
        <a href="${VIEWER.url}" target="_blank" rel="noopener" aria-label="Abrir em nova aba">${ICO.ext}</a>
      </div>`;
    /* A camada evita que o 3D "prenda" a rolagem da página no celular:
       só passa a responder ao toque depois que o usuário toca nela. */
    box.querySelector('.shield').addEventListener('click', (e) => e.currentTarget.remove());
    const fs = box.querySelector('[data-fs]');
    if (fs) fs.addEventListener('click', () => fullscreen(box));
  }

  function mountViewer(box) {
    if (CAN_EMBED && box.hasAttribute('data-auto')) { embed(box); return; }
    box.innerHTML = `
      <div class="v-cover">
        ${ICO.cube}
        <p>${CAN_EMBED ? 'Visualizador 3D oficial da linha STYLUS+.' : 'Neste ambiente o visualizador não pode ser incorporado. Abra-o em uma nova aba.'}</p>
        ${CAN_EMBED ? '<button class="pill" type="button" data-load>Carregar 3D</button>' : ''}
        <a class="pill ghost" href="${VIEWER.url}" target="_blank" rel="noopener">Abrir em nova aba ${ICO.ext}</a>
      </div>`;
    const btn = box.querySelector('[data-load]');
    if (btn) btn.addEventListener('click', () => { embed(box); box.querySelector('.shield')?.remove(); });
  }
  $$('[data-viewer]').forEach(mountViewer);

  /* ---------- ampliação (fecha também com o botão voltar do celular) ---------- */
  const lb = $('#lb'), lbImg = $('#lbImg');
  let lbW = 100, lbHist = false;
  function openZoom(src, alt) {
    lbImg.src = src; lbImg.alt = alt || ''; lbW = 100; lbImg.style.width = '';
    lb.hidden = false; document.body.style.overflow = 'hidden';
    try { history.pushState({ lb: 1 }, ''); lbHist = true; } catch (e) { lbHist = false; }
    $('#lbClose').focus();
  }
  function closeZoom(fromPop) {
    if (lb.hidden) return;
    lb.hidden = true; document.body.style.overflow = '';
    if (lbHist && !fromPop) { lbHist = false; history.back(); } else lbHist = false;
  }
  function scaleZoom(d) { lbW = Math.max(100, Math.min(400, lbW + d)); lbImg.style.width = `min(${lbW}%, ${9 * lbW}px)`; }
  $('#lbIn').addEventListener('click', () => scaleZoom(50));
  $('#lbOut').addEventListener('click', () => scaleZoom(-50));
  $('#lbClose').addEventListener('click', () => closeZoom());
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.id === 'lbScroll') closeZoom(); });
  addEventListener('popstate', () => { if (!lb.hidden) closeZoom(true); });
  document.addEventListener('click', (e) => {
    const z = e.target.closest('[data-zoom]');
    if (z) openZoom(z.dataset.zoom, z.dataset.alt);
  });

  /* ---------- tutorial em rolagem vertical ---------- */
  let mode = null, active = -1, io = null, userMoved = false;
  const dims = (src) => { const k = src.split('/').pop().replace('.webp', ''); const d = DIM[k]; return d ? `width="${d[0]}" height="${d[1]}"` : ''; };
  ['wheel', 'touchmove', 'keydown'].forEach((ev) => addEventListener(ev, () => { userMoved = true; }, { passive: true }));

  function renderSteps() {
    const n = mode.steps.length;
    $('#steps').innerHTML = mode.steps.map((s, i) => {
      const imgs = s.imgs || [];
      const fig = (im, j) => `
          <figure class="pic" data-zoom="${esc(im.src)}" data-alt="${esc(im.alt || '')}">
            ${imgs.length > 1 ? `<span class="seq">${j + 1}</span>` : ''}
            <img src="${esc(im.src)}" alt="${esc(im.alt || '')}" ${dims(im.src)}>
          </figure>`;
      return `
      <article class="step${s.alerta ? ' alert' : ''}" id="etapa-${i + 1}" data-i="${i}" aria-label="Etapa ${esc(s.rotulo || i + 1)}">
        <div class="s-head">
          <span class="s-n">${esc(s.rotulo || i + 1)}</span>
          <div><h2>${esc(s.titulo)}</h2>${s.tag ? `<span class="tag">${esc(s.tag)}</span>` : ''}</div>
        </div>
        ${s.alerta && !imgs.length ? `<div class="warn-art" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M26 4 10 27h12l-2 17 18-25H25z"/><path d="M6 6l36 36"/></svg><span>Energia desligada</span></div>` : ''}
        ${imgs.length ? `
        <div class="stage">
          <div class="seqs n${imgs.length}">${imgs.map(fig).join('')}</div>
          <p class="hint">${ICO.zoom} Toque na imagem para ampliar</p>
        </div>` : ''}
        <div class="s-body">
          <p class="s-text">${esc(s.texto)}</p>
          ${s.itens ? `<ol class="s-list${s.alerta ? ' ul' : ''}">${s.itens.filter((t) => t !== s.texto).map((t) => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}
          ${s.extra ? `<figure class="extra" data-zoom="${esc(s.extra.src)}" data-alt="${esc(s.extra.alt)}"><img src="${esc(s.extra.src)}" alt="${esc(s.extra.alt)}" ${dims(s.extra.src)}><figcaption>${esc(s.extra.legenda)}</figcaption></figure>` : ''}
          ${i === 0 ? `<div class="scroll-hint" aria-hidden="true">Role para a próxima etapa ${ICO.down}</div>` : ''}
        </div>
      </article>`;
    }).join('');
    $('#dots').innerHTML = mode.steps.map((s, i) => `<li><button type="button" data-i="${i}" aria-label="Ir para a etapa ${esc(s.rotulo || i + 1)}: ${esc(s.titulo)}">${esc(s.rotulo || i + 1)}</button></li>`).join('');
    $$('#switchModes').forEach((el) => { el.innerHTML = MODOS.map((m) => `<a href="#${m.id}" ${m.id === mode.id ? 'aria-current="page"' : ''}>${esc(m.titulo)}</a>`).join(''); });
    $('#prog').setAttribute('aria-valuemax', n);

    if (io) io.disconnect();
    /* Etapa "ativa" = a que cruza a faixa central da tela */
    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(+en.target.dataset.i); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('#steps .step').forEach((el) => io.observe(el));
  }

  function setActive(i) {
    if (i === active || !mode) return;
    const prev = active;
    active = i;
    const s = mode.steps[i], n = mode.steps.length;
    $$('#steps .step').forEach((el, j) => el.classList.toggle('on', j === i));
    const now = $('#tNow');
    now.textContent = `${s.rotulo && s.rotulo !== '!' ? s.rotulo + ' · ' : ''}${s.titulo}`;
    now.classList.remove('flash'); void now.offsetWidth; now.classList.add('flash');
    $('#count').textContent = `${i + 1} de ${n}`;
    $('#progBar').style.width = ((i + 1) / n * 100) + '%';
    $('#prog').setAttribute('aria-valuenow', i + 1);
    $$('#dots button').forEach((b, j) => {
      b.classList.toggle('done', j < i);
      if (j === i) { b.setAttribute('aria-current', 'step'); b.scrollIntoView({ block: 'nearest', inline: 'center' }); } else b.removeAttribute('aria-current');
    });
    /* toque leve no Android ao trocar de etapa (iPhone não suporta) */
    if (prev !== -1 && navigator.vibrate) { try { navigator.vibrate(12); } catch (e) { /* ignorado */ } }
    try { history.replaceState(history.state, '', '#' + mode.id + (i ? '-' + (i + 1) : '')); } catch (e) { /* ignorado */ }
    store.set('passo-' + mode.id, i);
  }

  function scrollToStep(i, smooth = true) {
    const el = $('#etapa-' + (i + 1));
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - ($('.top').offsetHeight + $('#tutBar').offsetHeight + 12);
    window.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
  }

  $('#dots').addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) scrollToStep(+b.dataset.i); });
  $('#tBack').addEventListener('click', () => { location.hash = 'inicio'; });
  $('#tTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- rotas ---------- */
  let current = '';
  function route() {
    if (!lb.hidden) { lb.hidden = true; document.body.style.overflow = ''; lbHist = false; }
    const h = location.hash.slice(1) || 'inicio';
    const m = h.match(/^(4x2|4x4|monobloco)(?:-(\d+))?$/);
    let view = ['inicio', 'tresd', 'anel'].includes(h) ? h : 'inicio';
    if (m) {
      view = 'tutorial';
      const target = m[2] ? +m[2] - 1 : 0;
      if (!mode || mode.id !== m[1] || current !== 'tutorial') {
        mode = MODOS.find((x) => x.id === m[1]);
        active = -1;
        $('#tMode').textContent = `${mode.num} · ${mode.titulo}`;
        renderSteps();
        show(view);
        userMoved = false;
        requestAnimationFrame(() => { scrollToStep(target, false); setActive(target); });
        /* se alguma imagem mudar a altura ao carregar, reposiciona na etapa pedida */
        Promise.all($$('#steps img').map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; })))
          .then(() => { if (!userMoved && target) scrollToStep(target, false); });
      }
      document.title = `${mode.titulo} · STYLUS+`;
      current = view;
      return;
    }
    if (io) { io.disconnect(); io = null; }
    mode = null;
    show(view);
    if (h !== 'escolha') window.scrollTo(0, 0);
    const titles = { inicio: 'Manual de instalação STYLUS+', tresd: 'STYLUS+ em 3D', anel: 'Anel nivelador STYLUS+' };
    document.title = titles[view];
    current = view;
  }
  function show(view) {
    $$('.view').forEach((v) => { v.hidden = v.dataset.view !== view; });
    document.body.classList.toggle('tut', view === 'tutorial');
    $$('.topnav a').forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + view));
  }
  addEventListener('hashchange', route);
  route();
}
