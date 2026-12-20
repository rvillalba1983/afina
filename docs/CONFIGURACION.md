# Configuración de Afina

Lo que hay que configurar fuera del código para que Afina funcione. Aquí no hay claves ni secretos.
La configuración común a todas las apps (Supabase, Google, Redirect URLs, cómo rehacerlo todo desde cero) está en [musica-comun/docs/CONFIGURACION.md](https://github.com/rvillalba1983/musica-comun/blob/main/docs/CONFIGURACION.md) y todo el SQL en [musica-comun/supabase/](https://github.com/rvillalba1983/musica-comun/blob/main/supabase/README.md).

## GitHub Pages

- Web: https://rvillalba1983.github.io/afina/
- Settings → Pages → Deploy from a branch → `main` / (root). Sin GitHub Actions ni secretos.
- Necesita que `musica-comun` esté publicado en el mismo dominio: carga el código común desde `/musica-comun/v1/…`.
- Ojo: la rama por defecto del repo en GitHub es `claude/project-thread-hs5qw2`; debería ser `main` (Settings → General → Default branch).

## Supabase

- No tiene login ni guarda datos en Supabase. Solo envía métricas de uso anónimas (las carga `sello.js` desde musica-comun; SQL en `musica-comun/supabase/metricas.sql`, ya ejecutado). Nada que configurar.

## En el navegador

- Claves de `localStorage` con prefijo `musica-afina` (no cambiarlo nunca: se perderían los ajustes guardados).
