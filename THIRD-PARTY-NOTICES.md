# Avisos de terceros

El código propio de Afina está bajo 0BSD (ver `LICENSE`). Los componentes de esta lista
**no** están bajo 0BSD: conservan su licencia y sus condiciones.

| Componente | Tipo | Licencia | Origen | Dónde |
|---|---|---|---|---|
| Código común de las apps (`/musica-comun/v1/base`, `/musica-comun/v1/utilidades`) | dependencia propia | la de [musica-comun](https://github.com/rvillalba1983/musica-comun) (mismo autor) | rvillalba1983/musica-comun | se carga desde `/musica-comun/v1/…` |
| lamejs (codificar grabaciones en MP3) | dependencia | LGPL-3.0 | https://github.com/zhuker/lamejs | lo carga musica-comun al grabar; no está en este repo |
| Young Serif | recurso (tipografía) | OFL-1.1 | Google Fonts | `index.html` (enlace a fonts.googleapis.com) |
| Atkinson Hyperlegible | recurso (tipografía) | OFL-1.1 | Google Fonts / Braille Institute | `index.html` (enlace a fonts.googleapis.com) |
| Google Fonts | servicio | Términos de Google | https://fonts.google.com | sirve las tipografías anteriores |
| Supabase | servicio | Términos de Supabase | https://supabase.com | sesión, métricas anónimas y datos compartidos (vía musica-comun); un fork debe usar su propio proyecto |
| Iconos e ilustración (`img/`) | recurso | propios del autor, 0BSD | — | `img/` |
| Algoritmo McLeod (detección de tono) | referencia | publicación científica; implementación propia | https://www.cs.otago.ac.nz/research/publications/oucs-2008-03.pdf | `js/afinador.js` |
| Síntesis Karplus–Strong | referencia | técnica publicada; implementación propia | https://en.wikipedia.org/wiki/Karplus%E2%80%93Strong_string_synthesis | sintes.js de musica-comun |
| Código asistido por IA (Claude) | IA | revisado y asumido por el autor; publicado como propio bajo 0BSD | commits con «Co-Authored-By: Claude» | todo el repo |
