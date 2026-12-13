/*
 * config.js — Lo propio de Afina (nivel 3). El código común está en /musica-comun/v1/.
 * Para sacar otra app de utilidades: copiar el repo y cambiar este archivo, el CSS y los iconos.
 */
window.MusicaApp = {
  web: 'afina',
  nombre: 'Afina',
  prefijo: 'musica-afina',          // claves del navegador: no cambiarlo nunca
  instalarTitulo: 'Instala Afina en tu ordenador o móvil; funciona sin conexión',

  // Utilidades que salen, en este orden (ids de Musica.registrar)
  herramientas: ['afinador', 'bordon', 'voz'],

  laDefecto: 440,
  notacion: null,                   // 'latina' (Do Re Mi), 'anglo' (C D E) o null = según el idioma

  // Afinador: instrumentos que se ofrecen (ids de js/afinaciones.js; null = los 50) y el de partida
  instrumentos: null,
  instrumento: 'cromatico',

  hermanas: [
    { nombre: 'Metrónomo flamenco', url: '/metronomo-flamenco/' },
    { nombre: 'Metrónomo latino', url: '/metronomo-latino/' },
    { nombre: 'Metrónomo de canción de autor', url: '/metronomo-cancion-autor/' },
    { nombre: 'Metrónomo de estilos', url: '/metronomo-estilos/' }
  ]
};
