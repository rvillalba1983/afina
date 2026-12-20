# Afina

Afinador para 50 instrumentos (con sus afinaciones más usadas, La ajustable, temperamentos, aguja o
estroboscopio y nota escrita en los instrumentos transpositores), afinaciones propias sin límite que se
comparten con un enlace, nota y bordón de referencia, y la línea de tu voz para cantar afinado.
PWA: funciona sin conexión en ordenador, Android e iPhone. 62 idiomas.

Web: https://rvillalba1983.github.io/afina/

Usa el código común de [musica-comun](https://github.com/rvillalba1983/musica-comun)
(`/musica-comun/v1/base/` y `/musica-comun/v1/utilidades/`). Lo propio de Afina:
`js/config.js` (window.MusicaApp), `js/afinaciones.js` (instrumentos y temperamentos), `js/afinador.js`,
`js/bordon.js`, `js/voz.js`, `css/estilo.css`, `img/` e `i18n/` (diccionarios: clave = texto en español).

Probar en local: servir la carpeta que contiene este repo y `musica-comun` (`python3 -m http.server 8765`)
y abrir `http://localhost:8765/afina/`. En Chrome se puede simular el micrófono con
`--use-fake-device-for-media-stream --use-file-for-fake-audio-capture=archivo.wav`.

## Configuración

Pages y lo demás que se configura fuera del código: [docs/CONFIGURACION.md](docs/CONFIGURACION.md).
