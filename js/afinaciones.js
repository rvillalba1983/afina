/*
 * afinaciones.js — Instrumentos con sus afinaciones (en MIDI, de la cuerda más grave a la más aguda)
 * y temperamentos (desviación en cents de cada nota respecto al temperamento igual).
 * Las afinaciones propias de cada persona se guardan aparte (afinador.js).
 */
window.Afinaciones = {
  // 50 instrumentos más usados (pedido de Lito, 13-dic), con sus afinaciones más comunes (hasta 5).
  // notas en MIDI de la cuerda más grave (o la 1.ª en el mástil) a la más aguda; sin notas = cromático.
  // transpone: semitonos entre la nota escrita y la que suena (Si♭ = 2, Mi♭ alto = 9…).
  instrumentos: [
 {
  "id": "cromatico",
  "nombre": "Cromático (cualquier nota)",
  "familia": ""
 },
 {
  "id": "guitarra-clasica",
  "nombre": "Guitarra clásica y flamenca",
  "familia": "Guitarras",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     40,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "drop-d",
    "nombre": "Re en la sexta",
    "notas": [
     38,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "rondena",
    "nombre": "Rondeña (Re en la sexta, Fa♯ en la tercera)",
    "notas": [
     38,
     45,
     50,
     54,
     59,
     64
    ]
   },
   {
    "id": "dg",
    "nombre": "Re en la sexta y Sol en la quinta",
    "notas": [
     38,
     43,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "medio",
    "nombre": "Medio tono abajo",
    "notas": [
     39,
     44,
     49,
     54,
     58,
     63
    ]
   }
  ]
 },
 {
  "id": "guitarra-acustica",
  "nombre": "Guitarra acústica",
  "familia": "Guitarras",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     40,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "drop-d",
    "nombre": "Drop D",
    "notas": [
     38,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "dadgad",
    "nombre": "DADGAD",
    "notas": [
     38,
     45,
     50,
     55,
     57,
     62
    ]
   },
   {
    "id": "open-g",
    "nombre": "Abierta de Sol (Open G)",
    "notas": [
     38,
     43,
     50,
     55,
     59,
     62
    ]
   },
   {
    "id": "open-d",
    "nombre": "Abierta de Re (Open D)",
    "notas": [
     38,
     45,
     50,
     54,
     57,
     62
    ]
   }
  ]
 },
 {
  "id": "guitarra-electrica",
  "nombre": "Guitarra eléctrica",
  "familia": "Guitarras",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     40,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "medio",
    "nombre": "Medio tono abajo",
    "notas": [
     39,
     44,
     49,
     54,
     58,
     63
    ]
   },
   {
    "id": "drop-d",
    "nombre": "Drop D",
    "notas": [
     38,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "tono",
    "nombre": "Un tono abajo (D estándar)",
    "notas": [
     38,
     43,
     48,
     53,
     57,
     62
    ]
   },
   {
    "id": "drop-c",
    "nombre": "Drop C",
    "notas": [
     36,
     43,
     48,
     53,
     57,
     62
    ]
   }
  ]
 },
 {
  "id": "guitarra-12",
  "nombre": "Guitarra de 12 cuerdas",
  "familia": "Guitarras",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar (por pares)",
    "notas": [
     52,
     40,
     57,
     45,
     62,
     50,
     67,
     55,
     59,
     59,
     64,
     64
    ]
   },
   {
    "id": "medio",
    "nombre": "Medio tono abajo (por pares)",
    "notas": [
     51,
     39,
     56,
     44,
     61,
     49,
     66,
     54,
     58,
     58,
     63,
     63
    ]
   }
  ]
 },
 {
  "id": "guitarra-7",
  "nombre": "Guitarra de 7 cuerdas",
  "familia": "Guitarras",
  "afinaciones": [
   {
    "id": "si",
    "nombre": "Estándar con Si grave",
    "notas": [
     35,
     40,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "drop-a",
    "nombre": "Drop A",
    "notas": [
     33,
     40,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "brasil",
    "nombre": "Brasileña (Do grave)",
    "notas": [
     36,
     40,
     45,
     50,
     55,
     59,
     64
    ]
   },
   {
    "id": "rusa",
    "nombre": "Rusa (Sol abierta)",
    "notas": [
     38,
     43,
     47,
     50,
     55,
     59,
     62
    ]
   }
  ]
 },
 {
  "id": "requinto",
  "nombre": "Requinto",
  "familia": "Guitarras",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     45,
     50,
     55,
     60,
     64,
     69
    ]
   }
  ]
 },
 {
  "id": "bajo",
  "nombre": "Bajo eléctrico",
  "familia": "Bajos",
  "afinaciones": [
   {
    "id": "b4",
    "nombre": "4 cuerdas",
    "notas": [
     28,
     33,
     38,
     43
    ]
   },
   {
    "id": "b5",
    "nombre": "5 cuerdas",
    "notas": [
     23,
     28,
     33,
     38,
     43
    ]
   },
   {
    "id": "drop-d",
    "nombre": "Drop D",
    "notas": [
     26,
     33,
     38,
     43
    ]
   },
   {
    "id": "medio",
    "nombre": "Medio tono abajo",
    "notas": [
     27,
     32,
     37,
     42
    ]
   },
   {
    "id": "b6",
    "nombre": "6 cuerdas",
    "notas": [
     23,
     28,
     33,
     38,
     43,
     48
    ]
   }
  ]
 },
 {
  "id": "contrabajo",
  "nombre": "Contrabajo",
  "familia": "Bajos",
  "afinaciones": [
   {
    "id": "orquesta",
    "nombre": "Orquesta",
    "notas": [
     28,
     33,
     38,
     43
    ]
   },
   {
    "id": "solista",
    "nombre": "Solista (un tono arriba)",
    "notas": [
     30,
     35,
     40,
     45
    ]
   },
   {
    "id": "cinco",
    "nombre": "5 cuerdas (Si grave)",
    "notas": [
     23,
     28,
     33,
     38,
     43
    ]
   },
   {
    "id": "quintas",
    "nombre": "En quintas",
    "notas": [
     24,
     31,
     38,
     45
    ]
   }
  ]
 },
 {
  "id": "ukelele",
  "nombre": "Ukelele",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar (Sol Do Mi La)",
    "notas": [
     67,
     60,
     64,
     69
    ]
   },
   {
    "id": "sol-grave",
    "nombre": "Sol grave",
    "notas": [
     55,
     60,
     64,
     69
    ]
   },
   {
    "id": "re",
    "nombre": "En Re (La Re Fa♯ Si)",
    "notas": [
     69,
     62,
     66,
     71
    ]
   },
   {
    "id": "baritono",
    "nombre": "Barítono",
    "notas": [
     50,
     55,
     59,
     64
    ]
   }
  ]
 },
 {
  "id": "banjo",
  "nombre": "Banjo",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "open-g",
    "nombre": "5 cuerdas, Sol abierta",
    "notas": [
     67,
     50,
     55,
     59,
     62
    ]
   },
   {
    "id": "double-c",
    "nombre": "5 cuerdas, Double C",
    "notas": [
     67,
     48,
     55,
     60,
     62
    ]
   },
   {
    "id": "sawmill",
    "nombre": "5 cuerdas, Sawmill (Sol modal)",
    "notas": [
     67,
     50,
     55,
     60,
     62
    ]
   },
   {
    "id": "open-d",
    "nombre": "5 cuerdas, Re abierta",
    "notas": [
     66,
     50,
     54,
     57,
     62
    ]
   },
   {
    "id": "tenor",
    "nombre": "Tenor de 4 cuerdas",
    "notas": [
     48,
     55,
     62,
     69
    ]
   }
  ]
 },
 {
  "id": "mandolina",
  "nombre": "Mandolina",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Mandolina",
    "notas": [
     55,
     62,
     69,
     76
    ]
   },
   {
    "id": "mandola",
    "nombre": "Mandola",
    "notas": [
     48,
     55,
     62,
     69
    ]
   },
   {
    "id": "octava",
    "nombre": "Mandolina octava",
    "notas": [
     43,
     50,
     57,
     64
    ]
   }
  ]
 },
 {
  "id": "bandurria",
  "nombre": "Bandurria",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     56,
     61,
     66,
     71,
     76,
     81
    ]
   }
  ]
 },
 {
  "id": "laud",
  "nombre": "Laúd español",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     44,
     49,
     54,
     59,
     64,
     69
    ]
   }
  ]
 },
 {
  "id": "timple",
  "nombre": "Timple canario",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar (Sol Do Mi La Re)",
    "notas": [
     67,
     72,
     64,
     69,
     74
    ]
   },
   {
    "id": "requintado",
    "nombre": "Requintado (un tono arriba)",
    "notas": [
     69,
     74,
     66,
     71,
     76
    ]
   }
  ]
 },
 {
  "id": "charango",
  "nombre": "Charango",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     67,
     72,
     76,
     69,
     76
    ]
   },
   {
    "id": "natural",
    "nombre": "Natural (con Mi grave en la central)",
    "notas": [
     67,
     72,
     64,
     69,
     76
    ]
   }
  ]
 },
 {
  "id": "cuatro-ve",
  "nombre": "Cuatro venezolano",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     57,
     62,
     66,
     59
    ]
   }
  ]
 },
 {
  "id": "cuatro-pr",
  "nombre": "Cuatro puertorriqueño",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     47,
     52,
     57,
     62,
     67
    ]
   }
  ]
 },
 {
  "id": "tres",
  "nombre": "Tres cubano",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar (Sol Do Mi)",
    "notas": [
     55,
     60,
     64
    ]
   },
   {
    "id": "la",
    "nombre": "En La (La Re Fa♯)",
    "notas": [
     57,
     62,
     66
    ]
   }
  ]
 },
 {
  "id": "cavaquinho",
  "nombre": "Cavaquinho",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "dgbd",
    "nombre": "Re Sol Si Re",
    "notas": [
     62,
     67,
     71,
     74
    ]
   },
   {
    "id": "dgbe",
    "nombre": "Re Sol Si Mi",
    "notas": [
     62,
     67,
     71,
     76
    ]
   },
   {
    "id": "dadf",
    "nombre": "Re La Si Mi (Portugal)",
    "notas": [
     62,
     69,
     71,
     76
    ]
   }
  ]
 },
 {
  "id": "caipira",
  "nombre": "Viola caipira",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "cebolao-d",
    "nombre": "Cebolão en Re",
    "notas": [
     45,
     50,
     54,
     57,
     62
    ]
   },
   {
    "id": "cebolao-e",
    "nombre": "Cebolão en Mi",
    "notas": [
     47,
     52,
     56,
     59,
     64
    ]
   },
   {
    "id": "rio-abaixo",
    "nombre": "Rio abaixo",
    "notas": [
     43,
     50,
     55,
     59,
     62
    ]
   }
  ]
 },
 {
  "id": "guitarron",
  "nombre": "Guitarrón mexicano",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     33,
     38,
     43,
     48,
     52,
     45
    ]
   }
  ]
 },
 {
  "id": "vihuela",
  "nombre": "Vihuela mexicana",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     57,
     62,
     67,
     59,
     64
    ]
   }
  ]
 },
 {
  "id": "bouzouki",
  "nombre": "Bouzouki",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "griego4",
    "nombre": "Griego de 4 órdenes",
    "notas": [
     48,
     53,
     57,
     62
    ]
   },
   {
    "id": "griego3",
    "nombre": "Griego de 3 órdenes",
    "notas": [
     50,
     57,
     62
    ]
   },
   {
    "id": "irlandes-gdad",
    "nombre": "Irlandés GDAD",
    "notas": [
     43,
     50,
     57,
     62
    ]
   },
   {
    "id": "irlandes-gdae",
    "nombre": "Irlandés GDAE",
    "notas": [
     43,
     50,
     57,
     64
    ]
   },
   {
    "id": "irlandes-adad",
    "nombre": "Irlandés ADAD",
    "notas": [
     45,
     50,
     57,
     62
    ]
   }
  ]
 },
 {
  "id": "oud",
  "nombre": "Laúd árabe (oud)",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "arabe",
    "nombre": "Árabe",
    "notas": [
     36,
     41,
     45,
     50,
     55,
     60
    ]
   },
   {
    "id": "turco",
    "nombre": "Turco",
    "notas": [
     40,
     45,
     47,
     52,
     57,
     62
    ]
   }
  ]
 },
 {
  "id": "baglama",
  "nombre": "Bağlama (saz)",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "baglama",
    "nombre": "Bağlama düzeni (Sol Re La)",
    "notas": [
     55,
     50,
     57
    ]
   },
   {
    "id": "kara",
    "nombre": "Kara düzen (La Re Mi)",
    "notas": [
     57,
     50,
     52
    ]
   }
  ]
 },
 {
  "id": "sitar",
  "nombre": "Sitar",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "do",
    "nombre": "En Do (Sa Pa Sa Ma)",
    "notas": [
     36,
     43,
     48,
     53,
     60,
     72
    ]
   },
   {
    "id": "re",
    "nombre": "En Re",
    "notas": [
     38,
     45,
     50,
     55,
     62,
     74
    ]
   }
  ]
 },
 {
  "id": "balalaika",
  "nombre": "Balalaika",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "prima",
    "nombre": "Prima",
    "notas": [
     64,
     64,
     69
    ]
   },
   {
    "id": "secunda",
    "nombre": "Secunda",
    "notas": [
     57,
     57,
     62
    ]
   },
   {
    "id": "alto",
    "nombre": "Alto",
    "notas": [
     52,
     52,
     57
    ]
   }
  ]
 },
 {
  "id": "dobro",
  "nombre": "Dobro y lap steel",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "open-g",
    "nombre": "Sol abierta (dobro)",
    "notas": [
     43,
     47,
     50,
     55,
     59,
     62
    ]
   },
   {
    "id": "open-d",
    "nombre": "Re abierta",
    "notas": [
     38,
     45,
     50,
     54,
     57,
     62
    ]
   },
   {
    "id": "c6",
    "nombre": "C6 (lap steel)",
    "notas": [
     48,
     52,
     55,
     57,
     60,
     64
    ]
   },
   {
    "id": "e7",
    "nombre": "E7 (lap steel)",
    "notas": [
     47,
     50,
     52,
     56,
     59,
     64
    ]
   }
  ]
 },
 {
  "id": "arpa",
  "nombre": "Arpa",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "cromatico",
    "nombre": "Todas las cuerdas (cromático)",
    "notas": []
   }
  ]
 },
 {
  "id": "pipa",
  "nombre": "Pipa",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     45,
     50,
     52,
     57
    ]
   }
  ]
 },
 {
  "id": "guzheng",
  "nombre": "Guzheng",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "re",
    "nombre": "Pentatónica en Re (cromático)",
    "notas": []
   }
  ]
 },
 {
  "id": "koto",
  "nombre": "Koto",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "hira",
    "nombre": "Hirajōshi",
    "notas": [
     62,
     55,
     57,
     58,
     62,
     63,
     67,
     69,
     70,
     74,
     75,
     79,
     81
    ]
   }
  ]
 },
 {
  "id": "shamisen",
  "nombre": "Shamisen",
  "familia": "Cuerda pulsada",
  "afinaciones": [
   {
    "id": "hon",
    "nombre": "Honchōshi (4.ª y 8.ª)",
    "notas": [
     48,
     53,
     60
    ]
   },
   {
    "id": "ni",
    "nombre": "Niagari (5.ª y 8.ª)",
    "notas": [
     48,
     55,
     60
    ]
   },
   {
    "id": "san",
    "nombre": "Sansagari (4.ª y 7.ª)",
    "notas": [
     48,
     53,
     58
    ]
   }
  ]
 },
 {
  "id": "violin",
  "nombre": "Violín",
  "familia": "Cuerda frotada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     55,
     62,
     69,
     76
    ]
   },
   {
    "id": "scordatura",
    "nombre": "Cruzada (La Mi La Mi)",
    "notas": [
     57,
     64,
     69,
     76
    ]
   }
  ]
 },
 {
  "id": "viola",
  "nombre": "Viola",
  "familia": "Cuerda frotada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     48,
     55,
     62,
     69
    ]
   }
  ]
 },
 {
  "id": "violonchelo",
  "nombre": "Violonchelo",
  "familia": "Cuerda frotada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     36,
     43,
     50,
     57
    ]
   }
  ]
 },
 {
  "id": "erhu",
  "nombre": "Erhu",
  "familia": "Cuerda frotada",
  "afinaciones": [
   {
    "id": "estandar",
    "nombre": "Estándar",
    "notas": [
     62,
     69
    ]
   }
  ]
 },
 {
  "id": "flauta",
  "nombre": "Flauta travesera",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "do",
    "nombre": "Flauta en Do",
    "notas": []
   },
   {
    "id": "piccolo",
    "nombre": "Flautín (piccolo)",
    "notas": [],
    "transpone": -12
   },
   {
    "id": "alto",
    "nombre": "Flauta en Sol",
    "notas": [],
    "transpone": 5
   }
  ]
 },
 {
  "id": "flauta-dulce",
  "nombre": "Flauta dulce",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "soprano",
    "nombre": "Soprano",
    "notas": [],
    "transpone": -12
   },
   {
    "id": "contralto",
    "nombre": "Contralto",
    "notas": []
   },
   {
    "id": "tenor",
    "nombre": "Tenor",
    "notas": []
   },
   {
    "id": "bajo",
    "nombre": "Bajo",
    "notas": [],
    "transpone": -12
   }
  ]
 },
 {
  "id": "clarinete",
  "nombre": "Clarinete",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "sib",
    "nombre": "En Si♭",
    "notas": [],
    "transpone": 2
   },
   {
    "id": "la",
    "nombre": "En La",
    "notas": [],
    "transpone": 3
   },
   {
    "id": "mib",
    "nombre": "Requinto en Mi♭",
    "notas": [],
    "transpone": -3
   },
   {
    "id": "bajo",
    "nombre": "Clarinete bajo en Si♭",
    "notas": [],
    "transpone": 14
   }
  ]
 },
 {
  "id": "oboe",
  "nombre": "Oboe",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "oboe",
    "nombre": "Oboe",
    "notas": []
   },
   {
    "id": "corno",
    "nombre": "Corno inglés (en Fa)",
    "notas": [],
    "transpone": 7
   }
  ]
 },
 {
  "id": "fagot",
  "nombre": "Fagot",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "fagot",
    "nombre": "Fagot",
    "notas": []
   },
   {
    "id": "contra",
    "nombre": "Contrafagot",
    "notas": [],
    "transpone": 12
   }
  ]
 },
 {
  "id": "saxofon",
  "nombre": "Saxofón",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "alto",
    "nombre": "Alto en Mi♭",
    "notas": [],
    "transpone": 9
   },
   {
    "id": "tenor",
    "nombre": "Tenor en Si♭",
    "notas": [],
    "transpone": 14
   },
   {
    "id": "soprano",
    "nombre": "Soprano en Si♭",
    "notas": [],
    "transpone": 2
   },
   {
    "id": "baritono",
    "nombre": "Barítono en Mi♭",
    "notas": [],
    "transpone": 21
   }
  ]
 },
 {
  "id": "trompeta",
  "nombre": "Trompeta",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "sib",
    "nombre": "En Si♭",
    "notas": [],
    "transpone": 2
   },
   {
    "id": "do",
    "nombre": "En Do",
    "notas": []
   },
   {
    "id": "fliscorno",
    "nombre": "Fliscorno en Si♭",
    "notas": [],
    "transpone": 2
   },
   {
    "id": "corneta",
    "nombre": "Corneta en Si♭",
    "notas": [],
    "transpone": 2
   }
  ]
 },
 {
  "id": "trompa",
  "nombre": "Trompa",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "fa",
    "nombre": "En Fa",
    "notas": [],
    "transpone": 7
   },
   {
    "id": "mib",
    "nombre": "En Mi♭",
    "notas": [],
    "transpone": 9
   }
  ]
 },
 {
  "id": "trombon",
  "nombre": "Trombón",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "do",
    "nombre": "En Do (clave de fa)",
    "notas": []
   },
   {
    "id": "sib",
    "nombre": "En Si♭ (clave de sol)",
    "notas": [],
    "transpone": 14
   }
  ]
 },
 {
  "id": "bombardino",
  "nombre": "Bombardino",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "do",
    "nombre": "En Do (clave de fa)",
    "notas": []
   },
   {
    "id": "sib",
    "nombre": "En Si♭ (clave de sol)",
    "notas": [],
    "transpone": 14
   }
  ]
 },
 {
  "id": "tuba",
  "nombre": "Tuba",
  "familia": "Viento",
  "afinaciones": [
   {
    "id": "do",
    "nombre": "En Do (como suena)",
    "notas": []
   },
   {
    "id": "sib",
    "nombre": "En Si♭ (clave de sol, banda)",
    "notas": [],
    "transpone": 26
   },
   {
    "id": "mib",
    "nombre": "En Mi♭ (clave de sol, banda)",
    "notas": [],
    "transpone": 21
   }
  ]
 },
 {
  "id": "kalimba",
  "nombre": "Kalimba",
  "familia": "Otros",
  "afinaciones": [
   {
    "id": "17",
    "nombre": "17 láminas en Do",
    "notas": [
     60,
     62,
     64,
     65,
     67,
     69,
     71,
     72,
     74,
     76,
     77,
     79,
     81,
     83,
     84,
     86,
     88
    ]
   },
   {
    "id": "8",
    "nombre": "8 láminas en Do",
    "notas": [
     60,
     62,
     64,
     65,
     67,
     69,
     71,
     72
    ]
   }
  ]
 },
 {
  "id": "voz",
  "nombre": "Voz",
  "familia": "Otros",
  "afinaciones": [
   {
    "id": "voz",
    "nombre": "Cualquier nota",
    "notas": []
   }
  ]
 }
],

  // Temperamentos. 'raiz': si dependen de una tónica elegible (true) o van fijos sobre Do.
  // Cents de cada clase (Do..Si) respecto al igual; se igualan para que el La quede a 0 y el La de referencia no se mueva.
  temperamentos: (function () {
    const c = r => 1200 * Math.log2(r);
    const deRazones = rs => rs.map((r, i) => c(r) - 100 * i);
    const quintas = (q) => {       // cadena de quintas de q cents, de Mi♭ a Sol♯
      const out = new Array(12).fill(0);
      for (let k = -3; k <= 8; k++) { const pc = ((7 * k) % 12 + 12) % 12; let v = k * q; v = ((v % 1200) + 1200) % 1200; out[pc] = v - 100 * pc; }
      return out.map(x => x > 600 ? x - 1200 : x < -600 ? x + 1200 : x);
    };
    return [
      { id: 'igual', nombre: 'Temperamento igual', cents: new Array(12).fill(0) },
      { id: 'justa', nombre: 'Afinación justa', raiz: true, cents: deRazones([1, 16 / 15, 9 / 8, 6 / 5, 5 / 4, 4 / 3, 45 / 32, 3 / 2, 8 / 5, 5 / 3, 9 / 5, 15 / 8]) },
      { id: 'pitagorica', nombre: 'Pitagórica', raiz: true, cents: deRazones([1, 256 / 243, 9 / 8, 32 / 27, 81 / 64, 4 / 3, 729 / 512, 3 / 2, 128 / 81, 27 / 16, 16 / 9, 243 / 128]) },
      { id: 'mesotonico', nombre: 'Mesotónico de 1/4 de coma', raiz: true, cents: quintas(696.578) },
      { id: 'werckmeister', nombre: 'Werckmeister III', cents: [0, -9.8, -7.8, -5.9, -9.8, -2.0, -11.7, -3.9, -7.8, -11.7, -3.9, -7.8] },
      { id: 'vallotti', nombre: 'Vallotti', cents: [0, -5.9, -3.9, -2.0, -7.8, 2.0, -7.8, -2.0, -3.9, -5.9, 0, -9.8] }
    ];
  })(),

  // Desviación (cents) de la clase pc con el temperamento t y la tónica raiz, con el La fijo
  desvio(t, pc, raiz) {
    if (!t) return 0;
    const r = t.raiz ? (raiz || 0) : 0;
    const v = i => t.cents[((i - r) % 12 + 12) % 12];
    return v(pc) - v(9);
  }
};
