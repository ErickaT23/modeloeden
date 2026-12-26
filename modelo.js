/* Two Design · Datos propios de este modelo de invitación (Edén).
   Cada modelo tiene su propio modelo.js: qué secciones se pueden apagar, los datos de ejemplo,
   los íconos del itinerario, las tipografías y las partes que no se editan como texto.
   El admin, el panel y contenido.js son iguales en todos los modelos. */
window.T2D_MODELO = {
  nombre: "Edén",

  /* Partes que no se editan como texto (las llena el código o son de Two Design) */
  EXCL: "script,style,svg,noscript,#mdl,#wall,#dots,#tl,.cd,#gName,#gPass,#gWord,#gateName,#seal,#stTxt,#pista,#luz,#music,footer,[data-t2d-skip]",

  /* Nombre de cada sección para agruparlos en el admin (por id o clase de la sección) */
  SEC_NAMES: {
    gate: "Sobre", inicio: "Portada interior", padres: "Bendición de los padres", cuenta: "Fecha y cuenta regresiva",
    ceremonia: "Ceremonia", recepcion: "Recepción", itinerario: "Itinerario", dress: "Código de vestimenta",
    gifts: "Regalo", playlist: "Playlist", galeria: "Galería", deseos: "Buenos deseos", rsvp: "Confirmación"
  },

  /* Secciones que se pueden encender o apagar */
  SECTIONS: [
    { k: "padres", sel: "#padres", name: "Bendición de los padres" },
    { k: "cuenta", sel: "#cuenta", name: "Fecha y cuenta regresiva" },
    { k: "ceremonia", sel: "#ceremonia", name: "Ceremonia" },
    { k: "recepcion", sel: "#recepcion", name: "Recepción" },
    { k: "itinerario", sel: "#itinerario", name: "Itinerario" },
    { k: "vestimenta", sel: "section.dress", name: "Código de vestimenta" },
    { k: "regalos", sel: "section.gifts", name: "Regalo" },
    { k: "playlist", sel: "#playlist", name: "Playlist" },
    { k: "galeria", sel: "#galeria", name: "Galería de fotos" },
    { k: "deseos", sel: "#deseos", name: "Buenos deseos" },
    { k: "rsvp", sel: "#rsvp", name: "Confirmación de asistencia" }
  ],

  /* Íconos disponibles para el itinerario (dibujados en index.html) */
  ICONS: ["arco", "anillos", "brindis", "cena", "pastel", "marimba"],

  /* Tipografías que se pueden elegir en el admin (la primera de cada lista es la original del diseño) */
  FONTS_TITLE: [
    { id: "pinyon", name: "Pinyon Script (original)", css: '"Pinyon Script",cursive' },
    { id: "greatvibes", name: "Great Vibes", css: '"Great Vibes",cursive', gf: "Great+Vibes" },
    { id: "parisienne", name: "Parisienne", css: "Parisienne,cursive", gf: "Parisienne" },
    { id: "alexbrush", name: "Alex Brush", css: '"Alex Brush",cursive', gf: "Alex+Brush" },
    { id: "allura", name: "Allura", css: "Allura,cursive", gf: "Allura" },
    { id: "playfair", name: "Playfair Display", css: '"Playfair Display",Georgia,serif', gf: "Playfair+Display:ital,wght@0,400;0,600;1,400;1,500" },
    { id: "marcellus", name: "Marcellus", css: "Marcellus,Georgia,serif", gf: "Marcellus" }
  ],
  FONTS_BODY: [
    { id: "cormorant", name: "Cormorant Garamond (original)", css: '"Cormorant Garamond",Georgia,serif' },
    { id: "ebgaramond", name: "EB Garamond", css: '"EB Garamond",Georgia,serif', gf: "EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "lora", name: "Lora", css: "Lora,Georgia,serif", gf: "Lora:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "jost", name: "Jost", css: "Jost,Arial,sans-serif", gf: "Jost:ital,wght@0,300;0,400;0,500;1,400" },
    { id: "montserrat", name: "Montserrat", css: "Montserrat,Arial,sans-serif", gf: "Montserrat:ital,wght@0,300;0,400;0,500;1,400" }
  ],

  /* Datos de ejemplo del modelo (se reemplazan desde el admin) */
  DEF_DATOS: {
    novios: "Adriana & Cristóbal",
    iniciales: { a: "A", b: "C" },
    fecha: "2027-04-10T16:00",
    fechaLimite: "2027-03-10",
    lugar: "Casa Nicolasa, San Jorge Muxbal, Guatemala",
    album: "https://drive.google.com/",
    banco: { banco: "Banco Industrial", tipo: "Monetaria", cuenta: "000-000000-0", nombre: "Adriana Benítez" },
    itinerario: [
      { hora: "4:00", ampm: "p.m.", titulo: "Ceremonia", detalle: "En el jardín", icono: "arco" },
      { hora: "5:00", ampm: "p.m.", titulo: "Cóctel", detalle: "Brindis de bienvenida", icono: "brindis" },
      { hora: "5:30", ampm: "p.m.", titulo: "Recepción", detalle: "Entrada de los novios", icono: "anillos" },
      { hora: "6:30", ampm: "p.m.", titulo: "Cena", detalle: "Bajo los faroles", icono: "cena" },
      { hora: "8:00", ampm: "p.m.", titulo: "Pastel", detalle: "Y brindis", icono: "pastel" },
      { hora: "8:30", ampm: "p.m.", titulo: "Fiesta", detalle: "Marimba y baile", icono: "marimba" }
    ],
    frases: {
      nosVemos: "Nos vemos el 10 de abril en Casa Nicolasa.",
      graciasNo: "Recibimos tu respuesta. ¡Te llevaremos en el corazón!",
      hoyTitulo: "¡Hoy es el gran día!",
      hoyTexto: "Te esperamos a las 4:00 p.m. en Casa Nicolasa",
      despuesTitulo: "¡Gracias por celebrar con nosotros!",
      despuesTexto: "Comparte tus fotos y videos de la boda en nuestro álbum digital"
    }
  },

  /* Nombre de cada frase en el admin */
  FRASE_NAMES: {
    nosVemos: "Al confirmar que sí (después de “Confirmaste X lugares.”)",
    graciasNo: "Al responder que no",
    hoyTitulo: "El día de la boda · título de la cuenta regresiva",
    hoyTexto: "El día de la boda · texto",
    despuesTitulo: "Después de la boda · título",
    despuesTexto: "Después de la boda · texto"
  }
};
