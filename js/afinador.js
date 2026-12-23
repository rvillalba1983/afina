/*
 * afinador.js — Afinador cromático y por cuerdas.
 * La de referencia ajustable, temperamentos, aguja o estroboscopio, instrumentos y afinaciones
 * (las de serie de js/afinaciones.js y las propias, sin límite, guardadas en el navegador
 * y que se pueden compartir con un enlace).
 * Emite 'afinador:nota' {midi, frec, cents} para quien lo quiera (bordón: «fijar esta nota»).
 * Cuerda automática (14-dic): reconoce sola qué cuerda (o nota) estás afinando en cualquier instrumento,
 * con tolerancia a errores de octava y sin saltar entre cuerdas; marca las que ya están afinadas y cronometra.
 * Emite 'afinador:completo' {segundos, instrumento, afinacion, cuerdas} al dejar todas afinadas.
 * Emite 'afinador:instrumento' al cambiar de instrumento o de afinación (lo usa «Tus cuerdas»).
 * Expone Musica.afinador {actual(), frecDe(midi), instrumento()} para los ejercicios.
 */
(function () {
  'use strict';
  const M = window.Musica, A = window.Afinaciones, N = M.notas;
  const aj = M.ajustes;
  M.tiempoCorto = M.tiempoCorto || (s => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); });

  // ---------- afinaciones propias ----------
  const Propias = {
    todas() { return aj.get('afinaciones-propias', []); },
    guardar(lista) { aj.set('afinaciones-propias', lista); M.emitir('afinaciones-propias', lista); },
    poner(a) {
      const l = Propias.todas();
      const i = l.findIndex(x => x.id === a.id);
      if (i >= 0) l[i] = a; else l.push(a);
      Propias.guardar(l);
    },
    quitar(id) { Propias.guardar(Propias.todas().filter(x => x.id !== id)); },
    // enlace para compartir: ?afinacion=Nombre~40.45.50.55.59.64
    enlace(a) {
      const u = new URL(location.href.split('#')[0]);
      u.search = '';
      u.searchParams.set('afinacion', a.nombre + '~' + a.notas.join('.'));
      return u.toString() + '#h-afinador';
    },
    leerEnlace() {
      const q = new URLSearchParams(location.search).get('afinacion');
      if (!q) return null;
      const [nombre, n] = q.split('~');
      const notas = (n || '').split('.').map(Number).filter(x => x >= 12 && x <= 108);
      if (!nombre || !notas.length || notas.length > 24) return null;
      return { id: 'p' + Date.now().toString(36), nombre: nombre.slice(0, 60), notas };
    }
  };
  M.AfinacionesPropias = Propias;

  // Instrumentos que ofrece esta app (perfil) más «Mis afinaciones» como un instrumento más
  function instrumentos() {
    const permitidos = M.APP.instrumentos;
    const l = A.instrumentos.filter(i => !permitidos || permitidos.indexOf(i.id) >= 0);
    const p = Propias.todas();
    if (p.length) l.push({ id: 'propias', nombre: 'Mis afinaciones', familia: 'Mías', afinaciones: p.map(a => ({ id: a.id, nombre: a.nombre, notas: a.notas, propia: true })) });
    return l;
  }

  M.registrar({
    id: 'afinador',
    titulo: 'Afinador',
    icono: '<svg viewBox="0 0 24 24"><path d="M12 3v10" stroke-width="2" stroke-linecap="round"/><path d="M4.5 15a8 8 0 0 1 15 0" fill="none" stroke-width="1.8"/><circle cx="12" cy="15" r="2"/></svg>',
    resumen: 'Cromático o por cuerdas, con el La que quieras y temperamentos.',
    crear
  });

  function crear(sec) {
    sec.innerHTML = `
      <div class="afi">
        <div class="afi-elige">
          <label class="campo">Instrumento
            <select class="afi-ins"></select>
          </label>
          <label class="campo afi-af-c">Afinación
            <select class="afi-af"></select>
          </label>
        </div>
        <div class="afi-visor" data-estado="parado">
          <div class="afi-nota" translate="no"><b class="afi-nombre">—</b><sub class="afi-oct"></sub></div>
          <div class="afi-datos"><span class="afi-hz">— Hz</span><span class="afi-cents"></span></div>
          <svg class="afi-aguja" viewBox="0 0 300 170" aria-hidden="true">
            <path class="arco" d="M30 150 A120 120 0 0 1 270 150" fill="none"/>
            <path class="arco-ok" d="M138.2 30.6 A120 120 0 0 1 161.8 30.6" fill="none"/>
            <g class="marcas"></g>
            <line class="mano" x1="150" y1="150" x2="150" y2="40"/>
            <circle cx="150" cy="150" r="7" class="eje"/>
            <text x="22" y="168" class="et">−50</text><text x="278" y="168" class="et" text-anchor="end">+50</text>
            <text x="150" y="20" class="et" text-anchor="middle">0</text>
          </svg>
          <canvas class="afi-estrobo" width="600" height="150" hidden></canvas>
          <p class="afi-transp" hidden></p>
          <p class="afi-cuerda-txt" hidden><b></b> <span class="afi-modo"></span></p>
          <p class="afi-pista" aria-live="polite">Pulsa «Escuchar» y toca una nota.</p>
          <button type="button" class="btn peque afi-a-bordon" hidden title="Deja sonar esta nota como bordón">Esta nota al bordón</button>
          <div class="afi-vista" role="group" aria-label="Vista">
            <button type="button" data-v="aguja" aria-pressed="true">Aguja</button>
            <button type="button" data-v="estrobo" aria-pressed="false">Estroboscopio</button>
          </div>
        </div>
        <div class="afi-mando">
          <button type="button" class="btn principal afi-escuchar"><span class="pto"></span><span class="txt">Escuchar</span></button>
        </div>
        <div class="afi-cuerdas" role="group" aria-label="Cuerdas: toca una para oírla"></div>
        <div class="afi-progreso" hidden aria-live="polite"><span class="afi-prog-txt"></span><button type="button" class="btn peque afi-otra-vez">Volver a empezar</button></div>
        <p class="nota afi-cuerdas-ayuda">No hace falta elegir cuerda: con el micro encendido, Afina reconoce sola la que estás tocando y la ilumina. Las que dejas afinadas se marcan con ✓. Toca una cuerda en la pantalla para oír su nota; si la eliges, se queda fija en ella.</p>
        <details class="afi-ajustes">
          <summary>La de referencia, temperamento y notación</summary>
          <div class="fila-campos">
            <div class="campo">La de referencia
              <div class="paso"><button type="button" data-la="-1">−</button><output class="afi-la" translate="no">440 Hz</output><button type="button" data-la="1">+</button></div>
              <div class="chips afi-la-rapido"><button type="button" data-v="440">440</button><button type="button" data-v="442">442</button><button type="button" data-v="443">443</button><button type="button" data-v="432">432</button><button type="button" data-v="415">415 barroco</button></div>
            </div>
            <label class="campo">Temperamento <select class="afi-temp"></select></label>
            <label class="campo afi-raiz-c">Tónica <select class="afi-raiz" translate="no"></select></label>
            <div class="campo">Notación
              <div class="chips afi-notacion"><button type="button" data-v="latina">Do Re Mi</button><button type="button" data-v="anglo">C D E</button></div>
            </div>
          </div>
        </details>
        <details class="afi-propias">
          <summary>Mis afinaciones <span class="cuenta"></span></summary>
          <p class="nota">Crea todas las que quieras: se guardan en este aparato y puedes mandarlas con un enlace.</p>
          <div class="afi-lista"></div>
          <button type="button" class="btn afi-nueva">+ Nueva afinación</button>
          <div class="afi-editor" hidden>
            <label class="campo">Nombre <input type="text" class="ed-nombre" maxlength="60" placeholder="Por ejemplo: Open C para slide"></label>
            <div class="ed-cuerdas"></div>
            <div class="ed-botones">
              <button type="button" class="btn peque ed-mas">+ Cuerda</button>
              <button type="button" class="btn peque ed-menos">− Cuerda</button>
              <span class="hueco"></span>
              <button type="button" class="btn ed-cancelar">Cancelar</button>
              <button type="button" class="btn principal ed-guardar">Guardar</button>
            </div>
          </div>
        </details>
        <details class="afi-tabla">
          <summary>Tabla de frecuencias</summary>
          <div class="tabla-frec" translate="no"></div>
        </details>
      </div>`;

    const $ = s => sec.querySelector(s);
    const visor = $('.afi-visor'), nombreEl = $('.afi-nombre'), octEl = $('.afi-oct'), hzEl = $('.afi-hz'), centsEl = $('.afi-cents');
    const mano = $('.mano'), pista = $('.afi-pista'), estrobo = $('.afi-estrobo'), agujaSvg = $('.afi-aguja');
    const btn = $('.afi-escuchar'), selIns = $('.afi-ins'), cuerdasEl = $('.afi-cuerdas');

    // marcas de la escala
    const g = $('.marcas');
    for (let c = -50; c <= 50; c += 5) {
      const a = (c / 50) * (Math.PI / 2 - 0.25);
      const r1 = c % 25 === 0 ? 104 : 112, r2 = 120;
      const x1 = 150 + r1 * Math.sin(a), y1 = 150 - r1 * Math.cos(a), x2 = 150 + r2 * Math.sin(a), y2 = 150 - r2 * Math.cos(a);
      g.insertAdjacentHTML('beforeend', `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"${c % 25 === 0 ? ' class="g"' : ''}/>`);
    }

    // ---------- estado ----------
    let vista = aj.get('afi-vista', 'aguja');
    let insId = aj.get('afi-ins', M.APP.instrumento || 'cromatico');
    let afId = aj.get('afi-af', null);
    const selAf = $('.afi-af');
    let fija = null;          // índice de cuerda fija o null (automático)
    let temp = A.temperamentos.find(t => t.id === aj.get('afi-temp', 'igual')) || A.temperamentos[0];
    let raiz = aj.get('afi-raiz', 0);

    // afinación llegada por enlace
    const llegada = Propias.leerEnlace();
    if (llegada) {
      const ya = Propias.todas().find(a => a.nombre === llegada.nombre && a.notas.join() === llegada.notas.join());
      const a = ya || llegada;
      if (!ya) Propias.poner(a);
      insId = 'propias'; afId = a.id;
      M.aviso('Afinación «' + a.nombre + '» guardada en Mis afinaciones');
      const u = new URL(location.href); u.searchParams.delete('afinacion'); history.replaceState(null, '', u);
    }

    function elInstrumento() { const l = instrumentos(); return l.find(i => i.id === insId) || l[0]; }
    // afinación en uso: {nombre, notas, transpone}
    function actual() {
      const ins = elInstrumento();
      if (!ins.afinaciones) return { nombre: ins.nombre, notas: [], transpone: 0 };
      const a = ins.afinaciones.find(x => x.id === afId) || ins.afinaciones[0];
      return { nombre: a.nombre, notas: a.notas || [], transpone: a.transpone || 0 };
    }
    function elegir(ins, af) {
      insId = ins; afId = af == null ? null : af;
      aj.set('afi-ins', insId); aj.set('afi-af', afId);
      fija = null; pintarIns(); pintarCuerdas(); reiniciarListas();
      M.emitir('afinador:instrumento');
    }

    function pintarIns() {
      const l = instrumentos();
      if (!l.find(i => i.id === insId)) insId = l[0].id;
      selIns.innerHTML = '';
      let fam = null, og = selIns;
      l.forEach(i => {
        if (i.familia !== fam) {
          fam = i.familia;
          if (fam) { og = document.createElement('optgroup'); og.label = fam; selIns.appendChild(og); } else og = selIns;
        }
        const o = document.createElement('option');
        o.value = i.id; o.textContent = i.nombre;
        og.appendChild(o);
      });
      selIns.value = insId;
      const ins = elInstrumento();
      const afs = ins.afinaciones || [];
      selAf.innerHTML = '';
      afs.forEach(a => {
        const o = document.createElement('option');
        o.value = a.id;
        o.textContent = a.nombre + (a.notas && a.notas.length && a.notas.length <= 8 ? ' · ' + a.notas.map(n => N.nombre(n, { octava: false })).join(' ') : '');
        selAf.appendChild(o);
      });
      if (!afs.find(a => a.id === afId)) afId = afs.length ? afs[0].id : null;
      selAf.value = afId || '';
      $('.afi-af-c').hidden = afs.length < 2;
      const t = actual().transpone, tr = $('.afi-transp');
      tr.hidden = !t;
      if (t) tr.textContent = 'Ves la nota escrita para tu instrumento (suena ' + Math.abs(t) + (Math.abs(t) === 1 ? ' semitono ' : ' semitonos ') + (t > 0 ? 'más grave' : 'más aguda') + ').';
    }
    selAf.addEventListener('change', () => elegir(insId, selAf.value));

    function pintarCuerdas() {
      const a = actual();
      cuerdasEl.innerHTML = '';
      cuerdasEl.hidden = !a.notas.length;
      $('.afi-cuerdas-ayuda').hidden = !a.notas.length;
      if (fija != null && fija >= a.notas.length) fija = null;
      a.notas.forEach((n, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cuerda';
        b.dataset.i = i;
        b.setAttribute('translate', 'no');
        b.innerHTML = `<small>${a.notas.length - i}</small><b>${N.nombre(n, { octava: false })}</b><i>${Math.floor(n / 12) - 1}</i><em class="ok" aria-hidden="true">✓</em>`;
        b.classList.toggle('lista', listas.has(i));
        b.title = 'Cuerda ' + (a.notas.length - i) + ' · ' + frecDe(n).toFixed(2) + ' Hz';
        b.setAttribute('aria-pressed', fija === i ? 'true' : 'false');
        b.addEventListener('click', () => {
          Sintes.pulsar(frecDe(n), { vol: 0.55 });
          fija = fija === i ? null : i;
          cuerdasEl.querySelectorAll('.cuerda').forEach((c, j) => c.setAttribute('aria-pressed', fija === j ? 'true' : 'false'));
          pintarModo();
        });
        cuerdasEl.appendChild(b);
      });
      cuerdasEl.style.setProperty('--n', a.notas.length || 1);
      cuerdasEl.classList.toggle('muchas', a.notas.length > 8);
    }

    // frecuencia objetivo de una nota con el La y el temperamento elegidos
    function frecDe(midi) { return N.frec(midi) * Math.pow(2, A.desvio(temp, ((midi % 12) + 12) % 12, raiz) / 1200); }

    selIns.addEventListener('change', () => elegir(selIns.value, null));

    // ---------- ajustes ----------
    const laOut = $('.afi-la');
    function pintarLa() {
      laOut.textContent = N.la + ' Hz';
      sec.querySelectorAll('.afi-la-rapido button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === N.la ? 'true' : 'false'));
      pintarCuerdas(); pintarTabla();
    }
    sec.querySelectorAll('[data-la]').forEach(b => b.addEventListener('click', () => { N.la = Math.max(400, Math.min(480, N.la + +b.dataset.la)); pintarLa(); }));
    sec.querySelectorAll('.afi-la-rapido button').forEach(b => b.addEventListener('click', () => { N.la = +b.dataset.v; pintarLa(); }));
    M.on('la', () => { laOut.textContent = N.la + ' Hz'; });

    const selTemp = $('.afi-temp'), selRaiz = $('.afi-raiz');
    A.temperamentos.forEach(t => selTemp.insertAdjacentHTML('beforeend', `<option value="${t.id}">${t.nombre}</option>`));
    selTemp.value = temp.id;
    function pintarRaiz() {
      selRaiz.innerHTML = '';
      for (let i = 0; i < 12; i++) selRaiz.insertAdjacentHTML('beforeend', `<option value="${i}">${N.clase(i)}</option>`);
      selRaiz.value = raiz;
      $('.afi-raiz-c').hidden = !temp.raiz;
    }
    selTemp.addEventListener('change', () => { temp = A.temperamentos.find(t => t.id === selTemp.value); aj.set('afi-temp', temp.id); pintarRaiz(); pintarCuerdas(); pintarTabla(); });
    selRaiz.addEventListener('change', () => { raiz = +selRaiz.value; aj.set('afi-raiz', raiz); pintarCuerdas(); pintarTabla(); });

    function pintarNotacion() { sec.querySelectorAll('.afi-notacion button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.v === 'latina') === N.latina ? 'true' : 'false')); }
    sec.querySelectorAll('.afi-notacion button').forEach(b => b.addEventListener('click', () => { N.latina = b.dataset.v === 'latina'; }));
    M.on('notacion', () => { pintarNotacion(); pintarIns(); pintarCuerdas(); pintarRaiz(); pintarTabla(); pintarPropias(); });

    // ---------- vista ----------
    function ponerVista(v) {
      vista = v; aj.set('afi-vista', v);
      agujaSvg.hidden = v !== 'aguja'; estrobo.hidden = v !== 'estrobo';
      sec.querySelectorAll('.afi-vista button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v ? 'true' : 'false'));
    }
    sec.querySelectorAll('.afi-vista button').forEach(b => b.addEventListener('click', () => ponerVista(b.dataset.v)));

    // ---------- escucha ----------
    let parar = null, fuente = null, ultimo = 0;
    const hist = [];
    let centsSuave = 0, mostrado = null;

    // ---------- cuerda automática ----------
    // La más cercana en cents; si la nota queda lejos de todas (más de 3 semitonos), se prueba una octava
    // arriba y abajo (en graves el micro a veces oye el armónico, o la fundamental se pierde).
    function candidata(f, notas) {
      const mejor = ff => {
        let i = 0, d = 1e9;
        notas.forEach((n, j) => { const c = Math.abs(1200 * Math.log2(ff / frecDe(n))); if (c < d - 0.5) { d = c; i = j; } });
        return { i, d, f: ff };
      };
      let r = mejor(f);
      if (r.d > 300) [f / 2, f * 2].forEach(ff => { const o = mejor(ff); if (o.d < 100 && o.d < r.d) r = o; });
      return r;
    }
    let cuerdaAuto = null, rivalN = 0;
    // No salta de cuerda por una lectura suelta: cambia si la nueva gana claramente varias veces seguidas,
    // o en el acto si la nota está ya muy lejos de la cuerda anterior (has pulsado otra).
    function automatica(f, notas) {
      const c = candidata(f, notas);
      if (cuerdaAuto == null || cuerdaAuto >= notas.length || c.i === cuerdaAuto) { cuerdaAuto = c.i; rivalN = 0; return c; }
      const dAct = Math.abs(1200 * Math.log2(c.f / frecDe(notas[cuerdaAuto])));
      if (dAct > 350 || (dAct - c.d > 60 && ++rivalN >= 3)) { cuerdaAuto = c.i; rivalN = 0; return c; }
      if (dAct - c.d <= 60) rivalN = 0;
      return { i: cuerdaAuto, d: dAct, f: c.f };
    }

    // ---------- cuerdas afinadas y cronómetro ----------
    const listas = new Set();
    let tInicio = 0, tBien = 0, tMal = 0, cuerdaBien = -1, completo = false;
    const progreso = $('.afi-progreso'), progTxt = $('.afi-prog-txt');
    function reiniciarListas() {
      listas.clear(); tInicio = 0; completo = false; cuerdaBien = -1;
      cuerdasEl.querySelectorAll('.cuerda').forEach(c => c.classList.remove('lista'));
      pintarProgreso();
    }
    function recordClave() { return 'afi-record:' + insId + ':' + (afId || ''); }
    function pintarProgreso() {
      const n = actual().notas.length;
      progreso.hidden = !n || !parar;
      if (!n) return;
      const t = tInicio ? Math.round(((completo ? tFin : performance.now()) - tInicio) / 1000) : 0;
      const rec = aj.get(recordClave(), null);
      if (completo) progTxt.textContent = '¡Todo afinado en ' + M.tiempoCorto(t) + '!' + (rec != null ? ' Récord: ' + M.tiempoCorto(rec) : '');
      else progTxt.textContent = 'Afinadas: ' + listas.size + ' de ' + n + (tInicio ? ' · ' + M.tiempoCorto(t) : '');
    }
    let tFin = 0;
    // una cuerda queda «lista» tras 0,7 s seguidos a menos de 4 cents; se desmarca si luego se va más de 15
    function seguirCuerda(i, cents, ahora) {
      const n = actual().notas.length;
      if (!tInicio) tInicio = ahora;
      if (i !== cuerdaBien) { cuerdaBien = i; tBien = tMal = 0; }
      const ac = Math.abs(cents);
      if (ac < 4) { tMal = 0; if (!tBien) tBien = ahora; if (ahora - tBien > 700 && !listas.has(i)) marcar(i, true); }
      else { tBien = 0; if (ac > 15 && listas.has(i)) { if (!tMal) tMal = ahora; if (ahora - tMal > 700) marcar(i, false); } }
      if (!completo && listas.size === n && n > 0) {
        completo = true; tFin = ahora;
        const seg = Math.round((tFin - tInicio) / 1000);
        const rec = aj.get(recordClave(), null);
        const nuevo = rec == null || seg < rec;
        if (nuevo) aj.set(recordClave(), seg);
        M.aviso(nuevo && rec != null ? '¡Nuevo récord! Afinado en ' + M.tiempoCorto(seg) : '¡Todo afinado en ' + M.tiempoCorto(seg) + '!', 3500);
        M.emitir('afinador:completo', { segundos: seg, instrumento: insId, afinacion: afId, cuerdas: n, record: nuevo });
      }
      pintarProgreso();
    }
    function marcar(i, si) {
      if (si) listas.add(i); else { listas.delete(i); completo = false; }
      const c = cuerdasEl.querySelectorAll('.cuerda')[i];
      if (c) c.classList.toggle('lista', si);
      if (si && navigator.vibrate) try { navigator.vibrate(30); } catch (e) {}
    }
    $('.afi-otra-vez').addEventListener('click', reiniciarListas);

    const cuerdaTxt = $('.afi-cuerda-txt');
    function pintarModo(i) {
      const a = actual();
      if (!a.notas.length || i == null && fija == null) { cuerdaTxt.hidden = true; return; }
      const k = fija != null ? fija : i;
      cuerdaTxt.hidden = false;
      cuerdaTxt.querySelector('b').textContent = 'Cuerda ' + (a.notas.length - k);
      cuerdaTxt.querySelector('.afi-modo').textContent = fija != null ? 'fija' : 'automática';
      cuerdaTxt.classList.toggle('fija', fija != null);
    }

    function lectura(r) {
      const ahora = performance.now();
      if (r.frec > 0 && r.claridad > 0.86) {
        // si la nota cambia de golpe (otra cuerda), se olvida lo anterior para responder enseguida
        if (hist.length && Math.abs(1200 * Math.log2(r.frec / hist[hist.length - 1])) > 120) {
          if (++salto >= 2) { hist.length = 0; salto = 0; } else { return; }
        } else salto = 0;
        hist.push(r.frec); if (hist.length > 5) hist.shift();
        const orden = hist.slice().sort((a, b) => a - b);
        let f = orden[Math.floor(orden.length / 2)];
        // nota objetivo: la cuerda fija, la cuerda que reconoce sola o la nota cromática más cercana
        const a = actual();
        let midi, cuerda = null;
        if (a.notas.length) {
          if (fija != null) { cuerda = fija; }
          else {
            const c = automatica(f, a.notas);
            cuerda = c.i; f = c.f;
            cuerdasEl.querySelectorAll('.cuerda').forEach((el, j) => el.classList.toggle('oye', j === cuerda));
          }
          midi = a.notas[cuerda];
          pintarModo(cuerda);
        } else midi = Math.round(N.midiDe(f) - A.desvio(temp, ((Math.round(N.midiDe(f)) % 12) + 12) % 12, raiz) / 100);
        const obj = frecDe(midi);
        let cents = 1200 * Math.log2(f / obj);
        if (mostrado !== midi) { centsSuave = cents; mostrado = midi; }
        centsSuave += (cents - centsSuave) * 0.45;
        pintarLectura(midi, f, centsSuave);
        if (cuerda != null) seguirCuerda(cuerda, centsSuave, ahora);
        ultimo = ahora;
        M.emitir('afinador:nota', { midi, frec: f, cents: centsSuave, cuerda });
      } else if (ahora - ultimo > 1600) {
        visor.dataset.estado = 'escucha';
        hist.length = 0; mostrado = null; cuerdaAuto = null; cuerdaBien = -1;
        cuerdasEl.querySelectorAll('.cuerda.oye').forEach(c => c.classList.remove('oye'));
        if (fija == null) cuerdaTxt.hidden = true;
        pintarProgreso();
      }
      medidor = r.nivel;
    }
    let salto = 0;

    let medidor = 0, centsVisor = 0, notaVisor = null;
    function pintarLectura(midi, f, cents) {
      const c = Math.max(-50, Math.min(50, cents));
      const esc = midi + (actual().transpone || 0);
      nombreEl.textContent = N.nombre(esc, { octava: false });
      octEl.textContent = Math.floor(esc / 12) - 1;
      hzEl.textContent = f.toFixed(1) + ' Hz';
      centsEl.textContent = (cents > 0 ? '+' : cents < 0 ? '−' : '') + Math.abs(cents).toFixed(0) + ' cents';
      const ok = Math.abs(cents) < 3, cerca = Math.abs(cents) < 10;
      visor.dataset.estado = ok ? 'afinado' : cerca ? 'cerca' : 'lejos';
      pista.textContent = ok ? 'Afinado' : Math.abs(cents) > 50 ? (cents < 0 ? 'Muy baja: sube bastante' : 'Muy alta: baja bastante') : cents < 0 ? 'Baja: sube un poco' : 'Alta: baja un poco';
      mano.setAttribute('transform', `rotate(${(c / 50) * (90 - 14.3)} 150 150)`);
      centsVisor = cents; notaVisor = midi;
      aBordon.hidden = !M.herramientas.bordon;
    }

    const aBordon = $('.afi-a-bordon');
    aBordon.addEventListener('click', () => { if (notaVisor != null) M.enviar('bordon', { midi: notaVisor, sonar: true }); });

    // estroboscopio
    let fase = 0, tAnt = 0, raf = 0;
    function dibujarEstrobo(t) {
      raf = requestAnimationFrame(dibujarEstrobo);
      if (vista !== 'estrobo' || estrobo.hidden) return;
      const dt = tAnt ? Math.min(0.1, (t - tAnt) / 1000) : 0; tAnt = t;
      const vivo = visor.dataset.estado !== 'escucha' && visor.dataset.estado !== 'parado';
      if (vivo) fase += centsVisor * dt * 2.2;
      const cx = estrobo.getContext('2d'), W = estrobo.width, H = estrobo.height;
      cx.clearRect(0, 0, W, H);
      const css = getComputedStyle(sec);
      const tinta = css.getPropertyValue('--tinta').trim() || '#222';
      const ok = Math.abs(centsVisor) < 3 && vivo;
      cx.fillStyle = ok ? (css.getPropertyValue('--ok').trim() || '#1a7f52') : tinta;
      [1, 2, 4].forEach((k, fila) => {
        const alto = H / 3 - 6, y = fila * (H / 3) + 3, paso = W / (6 * k);
        const off = ((fase * k) % (2 * paso) + 2 * paso) % (2 * paso);
        cx.globalAlpha = vivo ? 0.85 - fila * 0.2 : 0.15;
        for (let x = -2 * paso + off; x < W; x += 2 * paso) cx.fillRect(x, y, paso, alto);
      });
      cx.globalAlpha = 1;
    }

    async function empezar() {
      try {
        btn.disabled = true;
        const ctx = M.ctx();
        const s = await M.microfono.pedir('afinador');
        fuente = ctx.createMediaStreamSource(s);
        const a = actual();
        const min = a.notas.length ? N.frec(Math.min.apply(null, a.notas)) * 0.6 : 27;
        parar = Tono.escuchar(fuente, ctx, lectura, { min: Math.max(25, min), max: 2200 });
        sec.classList.add('activo');
        visor.dataset.estado = 'escucha';
        pista.textContent = 'Te escucho: toca una nota.';
        btn.querySelector('.txt').textContent = 'Parar';
        M.despierto(true);
        if (!raf) raf = requestAnimationFrame(dibujarEstrobo);
        pintarProgreso();
      } catch (e) {
        pista.textContent = e.message || String(e);
        M.microfono.soltar('afinador');
      } finally { btn.disabled = false; }
    }
    function detener() {
      if (!parar) return;
      parar(); parar = null;
      if (fuente) { try { fuente.disconnect(); } catch (e) {} fuente = null; }
      M.microfono.soltar('afinador');
      M.despierto(false);
      sec.classList.remove('activo');
      visor.dataset.estado = 'parado';
      pista.textContent = 'Pulsa «Escuchar» y toca una nota.';
      btn.querySelector('.txt').textContent = 'Escuchar';
      cancelAnimationFrame(raf); raf = 0;
      if (fija == null) cuerdaTxt.hidden = true;
      cuerdasEl.querySelectorAll('.cuerda.oye').forEach(c => c.classList.remove('oye'));
      tInicio = 0; if (!completo) { pintarProgreso(); } progreso.hidden = true;
    }
    btn.addEventListener('click', () => parar ? detener() : empezar());
    M.on('oculta', detener);
    M.on('seccion', d => { if (d.antes === 'afinador') detener(); });      // al ir a otra utilidad, el micro se apaga
    M.on('a:afinador', d => { if (d && d.escuchar && !parar) empezar(); });

    // ---------- afinaciones propias ----------
    const lista = $('.afi-lista'), editor = $('.afi-editor'), edCuerdas = $('.ed-cuerdas'), edNombre = $('.ed-nombre');
    let editando = null, edNotas = [];

    function pintarPropias() {
      const l = Propias.todas();
      $('.afi-propias .cuenta').textContent = l.length ? '(' + l.length + ')' : '';
      lista.innerHTML = l.length ? '' : '<p class="vacio">Aún no tienes ninguna.</p>';
      l.forEach(a => {
        const fila = M.el(`<div class="afi-propia">
          <button type="button" class="usar" title="Usar en el afinador"><b></b><span translate="no"></span></button>
          <button type="button" class="btn peque editar">Editar</button>
          <button type="button" class="btn peque compartir">Compartir</button>
          <button type="button" class="btn peque peligro borrar">Borrar</button></div>`);
        fila.querySelector('b').textContent = a.nombre;
        fila.querySelector('span').textContent = a.notas.map(n => N.nombre(n)).join(' ');
        fila.querySelector('.usar').addEventListener('click', () => { elegir('propias', a.id); scrollTo({ top: 0, behavior: 'smooth' }); });
        fila.querySelector('.editar').addEventListener('click', () => abrirEditor(a));
        fila.querySelector('.compartir').addEventListener('click', () => compartir(a));
        fila.querySelector('.borrar').addEventListener('click', () => {
          if (!confirm('¿Borrar la afinación «' + a.nombre + '»?')) return;
          Propias.quitar(a.id); pintarPropias(); if (insId === 'propias' && afId === a.id) afId = null; pintarIns(); pintarCuerdas();
        });
        lista.appendChild(fila);
      });
    }

    async function compartir(a) {
      const url = Propias.enlace(a);
      try {
        if (navigator.share) { await navigator.share({ title: a.nombre, text: 'Afinación ' + a.nombre, url }); return; }
      } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(url); M.aviso('Enlace copiado: pégalo donde quieras'); }
      catch (e) { prompt('Copia este enlace:', url); }
    }

    function abrirEditor(a) {
      editando = a || null;
      const base = a ? a.notas : (actual().notas.length ? actual().notas : [40, 45, 50, 55, 59, 64]);
      edNotas = base.slice();
      edNombre.value = a ? a.nombre : '';
      editor.hidden = false;
      $('.afi-nueva').hidden = true;
      pintarEditor();
      edNombre.focus();
    }
    function cerrarEditor() { editor.hidden = true; $('.afi-nueva').hidden = false; editando = null; }

    function pintarEditor() {
      edCuerdas.innerHTML = '';
      edNotas.forEach((n, i) => {
        const f = M.el(`<div class="ed-cuerda"><span class="num">${edNotas.length - i}</span>
          <button type="button" class="btn peque" data-d="-1" aria-label="Medio tono abajo">−</button>
          <button type="button" class="ed-nota" translate="no" title="Oír"></button>
          <button type="button" class="btn peque" data-d="1" aria-label="Medio tono arriba">+</button></div>`);
        const nb = f.querySelector('.ed-nota');
        nb.textContent = N.nombre(n);
        nb.addEventListener('click', () => Sintes.pulsar(frecDe(n), { vol: 0.55 }));
        f.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => {
          edNotas[i] = Math.max(12, Math.min(108, edNotas[i] + +b.dataset.d));
          pintarEditor();
          Sintes.pulsar(frecDe(edNotas[i]), { vol: 0.5, dur: 1.5 });
        }));
        edCuerdas.appendChild(f);
      });
      $('.ed-menos').disabled = edNotas.length <= 1;
      $('.ed-mas').disabled = edNotas.length >= 24;
    }
    $('.afi-nueva').addEventListener('click', () => abrirEditor(null));
    $('.ed-mas').addEventListener('click', () => { edNotas.push(Math.min(108, edNotas[edNotas.length - 1] + 5)); pintarEditor(); });
    $('.ed-menos').addEventListener('click', () => { edNotas.pop(); pintarEditor(); });
    $('.ed-cancelar').addEventListener('click', cerrarEditor);
    $('.ed-guardar').addEventListener('click', () => {
      const nombre = edNombre.value.trim() || ('Afinación ' + (Propias.todas().length + 1));
      const a = { id: editando ? editando.id : 'p' + Date.now().toString(36), nombre, notas: edNotas.slice() };
      Propias.poner(a);
      cerrarEditor();
      pintarPropias(); elegir('propias', a.id);
      M.aviso('Guardada «' + nombre + '»');
    });

    // ---------- tabla de frecuencias ----------
    function pintarTabla() {
      const t = $('.tabla-frec');
      let h = '<table><thead><tr><th></th>';
      for (let o = 0; o <= 8; o++) h += '<th>' + o + '</th>';
      h += '</tr></thead><tbody>';
      for (let pc = 0; pc < 12; pc++) {
        h += '<tr><th>' + N.clase(pc) + '</th>';
        for (let o = 0; o <= 8; o++) { const m = 12 * (o + 1) + pc; h += '<td data-m="' + m + '">' + frecDe(m).toFixed(m < 48 ? 2 : 1) + '</td>'; }
        h += '</tr>';
      }
      t.innerHTML = h + '</tbody></table>';
    }
    $('.tabla-frec').addEventListener('click', e => { const td = e.target.closest('td[data-m]'); if (td) Sintes.pulsar(frecDe(+td.dataset.m), { vol: 0.5 }); });

    M.afinador = { actual, frecDe, instrumento: () => elInstrumento() };
    M.emitir('afinador:listo');
    pintarIns(); pintarCuerdas(); pintarRaiz(); pintarNotacion(); ponerVista(vista); pintarPropias(); pintarLa();
    visor.dataset.estado = 'parado';
    if (llegada) sec.querySelector('.afi-propias').open = true;
  }
})();
