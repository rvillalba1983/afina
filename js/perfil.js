/*
 * perfil.js — Lo que distingue a esta app de las que salgan de la misma base.
 *
 * Para crear una versión nueva (guitarrista flamenco, cantante, batería…):
 *   1. Copia el repo.
 *   2. Cambia este archivo: web (nombre interno, sin espacios), textos, qué utilidades salen y en qué orden,
 *      afinaciones, escalas y acordes destacados, La por defecto, notación.
 *   3. Cambia los colores en css/tema.css y el icono en img/iconos/.
 *   4. Si la versión trae algo propio, añade un js/extra-*.js que llame a Musica.registrar({...})
 *      y enlázalo en index.html (y su id en «herramientas»).
 * El resto del código no se toca: cada utilidad lee de aquí lo que necesita.
 */
window.PERFIL = {
  web: 'afina',
  nombre: 'Afina',
  corto: 'Afina',
  lema: 'Afinador cromático, nota y bordón de referencia, tus propias afinaciones y la línea de tu voz para cantar afinado. En el móvil o el ordenador, sin conexión.',

  // Utilidades que salen, en este orden (ids de Musica.registrar)
  herramientas: ['afinador', 'bordon', 'voz'],

  laDefecto: 440,
  notacion: null,            // 'latina' (Do Re Mi), 'anglo' (C D E) o null = según el idioma

  // Afinador: instrumentos que se ofrecen (ids de js/afinaciones.js) y el de partida
  instrumentos: null,        // null = todos
  instrumento: 'cromatico',

  // Webs hermanas (enlaces al pie)
  metronomos: [
    { nombre: 'Metrónomo flamenco', url: 'https://rvillalba1983.github.io/metronomo-flamenco/' },
    { nombre: 'Metrónomo latino', url: 'https://rvillalba1983.github.io/metronomo-latino/' },
    { nombre: 'Metrónomo de canción de autor', url: 'https://rvillalba1983.github.io/metronomo-cancion-autor/' },
    { nombre: 'Metrónomo de estilos', url: 'https://rvillalba1983.github.io/metronomo-estilos/' }
  ]
};
