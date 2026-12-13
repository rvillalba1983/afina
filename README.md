# Afina

Afinador (50 instrumentos), nota y bordón de referencia, afinaciones propias y entonación de la voz. PWA sin conexión.

**En pausa (13-dic):** se espera la base común de código en 3 niveles (común a todas las apps / por tipo de app / propio de cada app). Piezas genéricas hechas aquí: ver «Piezas comunes» abajo.

## Piezas comunes (candidatas al nivel común)
- `js/nucleo.js` — `window.Musica`: AudioContext compartido con salida (volumen + recorte suave), micrófono compartido sin filtros (pedir/soltar por quien lo usa), notas (Do/C, La ajustable, leer nombres), ajustes en localStorage `musica-<web>:*`, eventos entre utilidades, `registrar()` de utilidades, aviso, Wake Lock, IndexedDB `musica-<web>`, WAV.
- `js/tono.js` — detector de nota (McLeod/MPM) reutilizable (afinador, voz, didáctica).
- `js/sintes.js` — sonidos con nota: cuerda pulsada (Karplus-Strong), notas sostenidas (órgano, cuerdas, voz, puro), tanpura.
- `js/movil.js` — sonido con pantalla bloqueada (audio silencioso + Media Session), genérico.
- `js/perfil.js` — qué utilidades lleva cada app y sus ajustes (para derivar versiones).
- `js/i18n.js`, `js/pwa.js`, `sw.js` — copiados de los metrónomos (data-web="afina", cachés `afina-*`).

## Propio de Afina
`js/afinaciones.js` (50 instrumentos, temperamentos), `js/afinador.js`, `js/bordon.js`, `js/voz.js`, `css/estilo.css`.

Falta: iconos e `img/taller.svg`, pruebas, diccionarios de idiomas, Pages.
