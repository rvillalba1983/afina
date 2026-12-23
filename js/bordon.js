/*
 * bordon.js — Nota de referencia y bordón (drone).
 * Toca una nota corta para afinar a oído o deja sonar un bordón continuo (con quinta y octava grave)
 * para estudiar entonación. Usa el La del afinador.
 * Emite 'bordon:nota' {midi, sonando} (la voz lo usa como nota objetivo).
 * Recibe 'a:bordon' {midi} para fijar la nota desde otra utilidad, y ?nota=0…11 desde Practica.
 */
(function () {
  'use strict';
  const M = window.Musica, N = M.notas, aj = M.ajustes;
  const tr = t => (window.I18N && t ? I18N.t(t) : t);

  M.registrar({
    id: 'bordon',
    titulo: 'Nota y bordón',
    icono: '<svg viewBox="0 0 24 24"><path d="M2 12c2.5-5 4.5-5 7 0s4.5 5 7 0 4.5-5 6 0" fill="none" stroke-width="1.8" stroke-linecap="round"/></svg>',
    resumen: 'Una nota para afinar de oído o un bordón continuo para cantar y entonar.',
    crear
  });

  const TIPOS = [
    { id: 'organo', nombre: 'Órgano' },
    { id: 'cuerdas', nombre: 'Cuerdas' },
    { id: 'tanpura', nombre: 'Tanpura' },
    { id: 'voz', nombre: 'Voz' },
    { id: 'puro', nombre: 'Tono puro' }
  ];

  function crear(sec) {
    sec.innerHTML = `
      <div class="bor">
        <div class="bor-teclas" role="group" aria-label="Nota" translate="no"></div>
        <div class="bor-fila">
          <div class="campo">Octava
            <div class="paso"><button type="button" data-o="-1" aria-label="Octava más grave">−</button><output class="bor-oct" translate="no">4</output><button type="button" data-o="1" aria-label="Octava más aguda">+</button></div>
          </div>
          <div class="campo">Sonido <div class="chips bor-tipo"></div></div>
        </div>
        <div class="bor-fila">
          <button type="button" class="conmutar bor-quinta" aria-pressed="false">+ Quinta</button>
          <button type="button" class="conmutar bor-grave" aria-pressed="false">+ Octava grave</button>
          <label class="campo bor-vol-c">Volumen <input type="range" class="bor-vol" min="0" max="100" value="60"></label>
        </div>
        <div class="bor-mando">
          <button type="button" class="btn bor-corta">▶ Oír la nota</button>
          <button type="button" class="btn principal bor-sostener"><span class="txt">Bordón continuo</span></button>
        </div>
        <p class="nota bor-estado" aria-live="polite"></p>
      </div>`;
    const $ = s => sec.querySelector(s);

    let pc = aj.get('bor-pc', 9), oct = aj.get('bor-oct', 3), tipo = aj.get('bor-tipo', 'organo');
    let quinta = aj.get('bor-quinta', false), grave = aj.get('bor-grave', false), vol = aj.get('bor-vol', 60);
    let sonando = null;

    const midi = () => 12 * (oct + 1) + pc;

    function pintarTeclas() {
      const t = $('.bor-teclas');
      t.innerHTML = '';
      for (let i = 0; i < 12; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tecla' + ([1, 3, 6, 8, 10].indexOf(i) >= 0 ? ' negra' : '');
        b.textContent = N.clase(i);
        b.setAttribute('aria-pressed', i === pc ? 'true' : 'false');
        b.addEventListener('click', () => { pc = i; guardar(); pintarTeclas(); if (sonando) reiniciar(); else corta(); });
        t.appendChild(b);
      }
    }
    function pintarTipo() {
      const c = $('.bor-tipo');
      c.innerHTML = '';
      TIPOS.forEach(x => {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = x.nombre;
        b.setAttribute('aria-pressed', x.id === tipo ? 'true' : 'false');
        b.addEventListener('click', () => { tipo = x.id; guardar(); pintarTipo(); if (sonando) reiniciar(); });
        c.appendChild(b);
      });
    }
    function pintar() {
      $('.bor-oct').textContent = oct;
      $('.bor-quinta').setAttribute('aria-pressed', quinta);
      $('.bor-grave').setAttribute('aria-pressed', grave);
      $('.bor-vol').value = vol;
      const n = N.nombre(midi());
      // las notas van aparte (sin traducir), separadas por « · »
      $('.bor-estado').textContent = (sonando ? 'Sonando · ' + n + (quinta ? ' · con su quinta' : '') : n)
        + ' · ' + N.frec(midi()).toFixed(1) + ' Hz' + (sonando ? '' : ' · La = ' + N.la + ' Hz');
      $('.bor-sostener .txt').textContent = sonando ? 'Parar el bordón' : 'Bordón continuo';
      $('.bor-sostener').classList.toggle('sonando', !!sonando);
      sec.classList.toggle('activo', !!sonando);
      if (M.marcarSeccion) M.marcarSeccion('bordon', !!sonando);
    }
    function guardar() {
      aj.set('bor-pc', pc); aj.set('bor-oct', oct); aj.set('bor-tipo', tipo);
      aj.set('bor-quinta', quinta); aj.set('bor-grave', grave); aj.set('bor-vol', vol);
      pintar();
      M.emitir('bordon:nota', { midi: midi(), sonando: !!sonando });
    }

    function corta() {
      const f = N.frec(midi()), v = vol / 100;
      if (tipo === 'tanpura' || tipo === 'cuerdas') Sintes.pulsar(f, { vol: 0.6 * v + 0.1, dur: 3 });
      else {
        const s = Sintes.sostener(f, { tipo, vol: 0.4 * v + 0.05 });
        setTimeout(() => s.parar(), 1600);
      }
    }

    function empezar() {
      const m = midi(), v = vol / 100;
      const notas = [m];
      if (quinta) notas.push(m + 7);
      if (grave) notas.push(m - 12);
      if (tipo === 'tanpura') {
        // ciclo Pa Sa' Sa' Sa (quinta, tónica, tónica, tónica grave)
        const f = n => N.frec(n);
        const ciclo = quinta ? [f(m + 7 - 12), f(m), f(m), f(m - 12)] : [f(m), f(m), f(m - 12), f(m)];
        const t = Sintes.tanpura(ciclo, { vol: 0.6 * v + 0.05, ciclo: 3.4 });
        sonando = { parar: t.parar, vol: t.vol };
      } else {
        const voces = notas.map((n, i) => Sintes.sostener(N.frec(n), { tipo, vol: (0.36 * v + 0.03) * (i ? 0.6 : 1) }));
        sonando = { parar: () => voces.forEach(x => x.parar()), vol: nv => voces.forEach((x, i) => x.vol((0.36 * nv + 0.03) * (i ? 0.6 : 1))) };
      }
      M.despierto(true);
      if (window.Movil) window.Movil.sonando(true, 'Bordón · ' + N.nombre(m));
      guardar();
    }
    function parar() {
      if (!sonando) return;
      sonando.parar(); sonando = null;
      M.despierto(false);
      if (window.Movil) window.Movil.sonando(false);
      guardar();
    }
    function reiniciar() { if (sonando) { sonando.parar(); sonando = null; M.despierto(false); empezar(); } }

    $('.bor-corta').addEventListener('click', corta);
    $('.bor-sostener').addEventListener('click', () => sonando ? parar() : empezar());
    sec.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => { oct = Math.max(1, Math.min(6, oct + +b.dataset.o)); guardar(); if (sonando) reiniciar(); else corta(); }));
    $('.bor-quinta').addEventListener('click', () => { quinta = !quinta; guardar(); reiniciar(); });
    $('.bor-grave').addEventListener('click', () => { grave = !grave; guardar(); reiniciar(); });
    $('.bor-vol').addEventListener('input', e => { vol = +e.target.value; aj.set('bor-vol', vol); if (sonando) sonando.vol(vol / 100); });

    M.on('a:bordon', d => {
      if (!d || d.midi == null) return;
      pc = ((d.midi % 12) + 12) % 12; oct = Math.max(1, Math.min(6, Math.floor(d.midi / 12) - 1));
      pintarTeclas(); guardar();
      if (d.sonar) { if (sonando) reiniciar(); else empezar(); }
    });
    M.on('la', () => { pintar(); reiniciar(); });
    M.on('notacion', () => { pintarTeclas(); pintar(); });
    M.on('bordon:parar', parar);

    // Afinador → «fijar esta nota en el bordón»
    let ultimaAfinador = null;
    M.on('afinador:nota', d => { ultimaAfinador = d.midi; });
    M.bordonActual = () => ({ midi: midi(), sonando: !!sonando });

    pintarTeclas(); pintarTipo(); pintar();
    setTimeout(() => M.emitir('bordon:nota', { midi: midi(), sonando: false }), 0);

    // Lito, 14-dic: Practica manda aquí el tono de su canción (?nota=0…11, en la octava que ya tengas).
    // No suena solo: el navegador no deja sonar sin un toque, así que se avisa de pulsar el bordón.
    const llega = recibirNota();
    if (llega != null) {
      pc = llega; pintarTeclas(); guardar();
      const bl = sec.closest('section') || sec;
      bl.classList.remove('recibe'); void bl.offsetWidth; bl.classList.add('recibe');
      setTimeout(() => M.aviso(tr('Tono traído de Practica') + ': ' + N.clase(pc) + ' · ▶ ' + tr('Bordón continuo'), 7000), 400);
    }
  }

  function recibirNota() {
    const u = new URL(location.href), q = u.searchParams.get('nota');
    if (q == null) return null;
    u.searchParams.delete('nota');
    try { history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
    return /^\d{1,2}$/.test(q) && +q < 12 ? +q : null;
  }
})();
