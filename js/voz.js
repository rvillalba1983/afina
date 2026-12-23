/*
 * voz.js — Entonación de la voz: la línea de tu voz sobre las notas, en vivo.
 * Nota objetivo = la del bordón (opcional, con su escala), porcentaje de tiempo afinado y tesitura
 * (la nota más grave y más aguda que has cantado). Usa el mismo detector que el afinador (tono.js).
 */
(function () {
  'use strict';
  const M = window.Musica, N = M.notas, aj = M.ajustes;

  M.registrar({
    id: 'voz',
    titulo: 'Afinar la voz',
    icono: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke-width="1.8"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke-width="1.8" stroke-linecap="round"/></svg>',
    resumen: 'Mira la línea de tu voz sobre las notas y cuánto rato vas afinado.',
    crear
  });

  const ESCALAS = [
    { id: 'ninguna', nombre: 'Solo la nota', p: [0] },
    { id: 'mayor', nombre: 'Escala mayor', p: [0, 2, 4, 5, 7, 9, 11] },
    { id: 'menor', nombre: 'Escala menor', p: [0, 2, 3, 5, 7, 8, 10] },
    { id: 'frigia', nombre: 'Modo frigio (flamenco)', p: [0, 1, 4, 5, 7, 8, 10] },
    { id: 'penta', nombre: 'Pentatónica', p: [0, 2, 4, 7, 9] },
    { id: 'cromatica', nombre: 'Todas las notas', p: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }
  ];
  const VENTANA = 8;          // segundos visibles
  const TOL = 15;             // cents para contar como afinado

  function crear(sec) {
    sec.innerHTML = `
      <div class="voz">
        <div class="voz-cab">
          <div class="voz-nota" translate="no"><b>—</b><span class="voz-cents"></span></div>
          <div class="voz-stats">
            <div><small>Afinado</small><b class="voz-pct">—</b></div>
            <div><small>Tesitura</small><b class="voz-tes" translate="no">—</b></div>
          </div>
        </div>
        <canvas class="voz-lienzo" width="900" height="360" aria-label="Línea de tu voz sobre las notas"></canvas>
        <div class="voz-mando">
          <button type="button" class="btn principal voz-escuchar"><span class="pto"></span><span class="txt">Escuchar mi voz</span></button>
          <label class="campo">Nota objetivo
            <select class="voz-obj"><option value="bordon">La del bordón</option><option value="libre">Ninguna (libre)</option></select>
          </label>
          <label class="campo">Guías <select class="voz-esc"></select></label>
          <button type="button" class="conmutar voz-con-bordon" aria-pressed="false">Con bordón sonando</button>
          <button type="button" class="btn peque voz-reset">Empezar de cero</button>
        </div>
        <p class="nota">Canta una nota larga y mira la línea: verde si vas afinado (a menos de ${TOL} cents), ámbar si te desvías. Con el bordón sonando usa auriculares, para que el micro solo oiga tu voz.</p>
      </div>`;
    const $ = s => sec.querySelector(s);
    const lienzo = $('.voz-lienzo'), cx = lienzo.getContext('2d');
    const selObj = $('.voz-obj'), selEsc = $('.voz-esc');
    ESCALAS.forEach(e => selEsc.insertAdjacentHTML('beforeend', `<option value="${e.id}">${e.nombre}</option>`));
    selObj.value = aj.get('voz-obj', 'bordon');
    selEsc.value = aj.get('voz-esc', 'ninguna');
    selObj.addEventListener('change', () => { aj.set('voz-obj', selObj.value); dibujar(); });
    selEsc.addEventListener('change', () => { aj.set('voz-esc', selEsc.value); dibujar(); });

    let objetivo = (M.bordonActual && M.bordonActual().midi) || 57;
    let bordonSuena = false;
    M.on('bordon:nota', d => { objetivo = d.midi; bordonSuena = d.sonando; $('.voz-con-bordon').setAttribute('aria-pressed', bordonSuena); dibujar(); });

    // ---------- datos ----------
    let puntos = [];          // {t, m} m = midi decimal o null
    let tCanto = 0, tAfinado = 0, grave = null, aguda = null, centro = 57;
    const hist = [];

    function reset() { puntos = []; tCanto = 0; tAfinado = 0; grave = aguda = null; pintarStats(); dibujar(); }
    $('.voz-reset').addEventListener('click', reset);

    function pintarStats() {
      $('.voz-pct').textContent = tCanto > 0.5 ? Math.round(100 * tAfinado / tCanto) + ' %' : '—';
      $('.voz-tes').textContent = grave != null ? N.nombre(grave) + ' – ' + N.nombre(aguda) : '—';
    }

    function escalaActiva() {
      const e = ESCALAS.find(x => x.id === selEsc.value) || ESCALAS[0];
      return selObj.value === 'libre' ? null : e.p.map(p => (objetivo + p) % 12);
    }

    // nota de referencia más cercana: el objetivo, las notas de la guía o, en libre, cualquier semitono
    function referencia(m) {
      const pcs = escalaActiva();
      if (!pcs) return Math.round(m);
      let best = null, d = 1e9;
      for (let k = Math.floor(m) - 12; k <= Math.ceil(m) + 12; k++) {
        if (pcs.indexOf(((k % 12) + 12) % 12) < 0) continue;
        if (Math.abs(k - m) < d) { d = Math.abs(k - m); best = k; }
      }
      return best;
    }

    let tPrev = 0;
    function lectura(r) {
      const t = performance.now() / 1000;
      const dt = tPrev ? Math.min(0.2, t - tPrev) : 0; tPrev = t;
      let m = null;
      if (r.frec > 0 && r.claridad > 0.8 && r.frec > 60 && r.frec < 1300) {
        hist.push(r.frec); if (hist.length > 3) hist.shift();
        const f = hist.slice().sort((a, b) => a - b)[Math.floor(hist.length / 2)];
        m = N.midiDe(f);
        const ref = referencia(m), c = 100 * (m - ref);
        tCanto += dt;
        if (Math.abs(c) <= TOL) tAfinado += dt;
        const red = Math.round(m);
        // tesitura: solo notas sostenidas (3 lecturas seguidas cerca)
        if (puntos.length > 3 && puntos.slice(-3).every(p => p.m != null && Math.abs(p.m - m) < 0.5)) {
          if (grave == null || red < grave) grave = red;
          if (aguda == null || red > aguda) aguda = red;
        }
        $('.voz-nota b').textContent = N.nombre(ref);
        $('.voz-cents').textContent = (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c).toFixed(0) + ' cents';
        sec.dataset.estado = Math.abs(c) <= TOL ? 'afinado' : 'lejos';
        centro += (m - centro) * 0.03;
      } else { hist.length = 0; sec.dataset.estado = 'escucha'; }
      puntos.push({ t, m });
      while (puntos.length && puntos[0].t < t - VENTANA - 1) puntos.shift();
      pintarStats();
    }

    // ---------- dibujo ----------
    let raf = 0;
    function dibujar() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = lienzo.clientWidth || 600, H = lienzo.clientHeight || 260;
      if (lienzo.width !== Math.round(W * dpr)) { lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr); }
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, W, H);
      const css = getComputedStyle(sec);
      const col = k => css.getPropertyValue(k).trim();
      const pcs = escalaActiva();
      const libre = !pcs;
      const mitad = 7;
      const c0 = libre ? centro : (objetivo + (Math.abs(centro - objetivo) > 6 ? Math.round((centro - objetivo) / 12) * 12 : 0));
      const lo = Math.round(c0) - mitad, hi = Math.round(c0) + mitad;
      const y = m => H - ((m - lo + 0.5) / (hi - lo + 1)) * H;
      const izq = 46;
      cx.font = '12px ' + (col('--letra') || 'sans-serif');
      cx.textBaseline = 'middle';
      for (let k = lo; k <= hi; k++) {
        const pc = ((k % 12) + 12) % 12;
        const enGuia = pcs && pcs.indexOf(pc) >= 0, esObj = !libre && pc === objetivo % 12;
        const yy = y(k);
        if (esObj) { cx.fillStyle = col('--ok-suave') || 'rgba(30,140,90,.15)'; cx.fillRect(izq, yy - (H / (hi - lo + 1)) * 0.5, W - izq, H / (hi - lo + 1)); }
        cx.strokeStyle = esObj ? col('--ok') : enGuia ? col('--tinta-2') : col('--raya');
        cx.lineWidth = esObj ? 2 : 1;
        cx.globalAlpha = enGuia || esObj || libre ? 1 : 0.5;
        cx.beginPath(); cx.moveTo(izq, yy); cx.lineTo(W, yy); cx.stroke();
        cx.fillStyle = esObj ? col('--ok') : col('--tinta-2');
        cx.fillText(N.nombre(k), 4, yy);
      }
      cx.globalAlpha = 1;
      // línea de la voz
      const ahora = performance.now() / 1000;
      const x = t => izq + (W - izq) * (1 - (ahora - t) / VENTANA);
      cx.lineWidth = 3.5; cx.lineCap = 'round'; cx.lineJoin = 'round';
      let ant = null;
      for (const p of puntos) {
        if (p.m == null || p.m < lo - 1 || p.m > hi + 1) { ant = null; continue; }
        if (ant) {
          const ref = referencia(p.m), c = 100 * (p.m - ref);
          cx.strokeStyle = Math.abs(c) <= TOL ? col('--ok') : Math.abs(c) <= 35 ? col('--ambar') : col('--rojo');
          cx.beginPath(); cx.moveTo(x(ant.t), y(ant.m)); cx.lineTo(x(p.t), y(p.m)); cx.stroke();
        }
        ant = p;
      }
    }
    function bucle() { dibujar(); raf = requestAnimationFrame(bucle); }

    // ---------- micro ----------
    let parar = null, fuente = null;
    const btn = $('.voz-escuchar');
    async function empezar() {
      try {
        btn.disabled = true;
        const ctx = M.ctx();
        const s = await M.microfono.pedir('voz');
        fuente = ctx.createMediaStreamSource(s);
        parar = Tono.escuchar(fuente, ctx, lectura, { min: 60, max: 1300, tam: 2048, cada: 30, umbral: 0.008 });
        tPrev = 0;
        btn.querySelector('.txt').textContent = 'Parar';
        sec.classList.add('activo');
        M.despierto(true);
        if (!raf) bucle();
      } catch (e) { M.aviso(e.message || String(e), 5000); M.microfono.soltar('voz'); }
      finally { btn.disabled = false; }
    }
    function detener() {
      if (!parar) return;
      parar(); parar = null;
      try { fuente.disconnect(); } catch (e) {}
      M.microfono.soltar('voz');
      M.despierto(false);
      btn.querySelector('.txt').textContent = 'Escuchar mi voz';
      sec.classList.remove('activo');
      sec.dataset.estado = '';
      cancelAnimationFrame(raf); raf = 0;
    }
    btn.addEventListener('click', () => parar ? detener() : empezar());
    M.on('oculta', detener);
    M.on('seccion', d => { if (d.antes === 'voz') detener(); });

    $('.voz-con-bordon').addEventListener('click', () => {
      if (bordonSuena) M.emitir('bordon:parar');
      else { selObj.value = 'bordon'; aj.set('voz-obj', 'bordon'); M.emitir('a:bordon', { midi: objetivo, sonar: true }); }
    });

    window.addEventListener('resize', dibujar);
    requestAnimationFrame(dibujar);
  }
})();
