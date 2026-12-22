/* ============================================================
   INVITACIÓN XV AÑOS · ARCHIVO DE CONFIGURACIÓN
   ------------------------------------------------------------
   Datos reales de la invitación de Emma Maité Velardez.
   Todo el contenido editable está aquí: textos, fecha, lugar,
   enlaces, colores, playlist, confirmación y música.
   ============================================================ */

window.INVITACION = {

  /* ---------- Datos generales ---------- */
  meta: {
    title: "Mis XV Años · Emma Maité"
  },

  /* ---------- Sobre de entrada ----------
     La primera pantalla es el sobre: al pulsarlo se abre la invitación
     y comienza la música. */
  intro: {
    button: "Abrir invitación",
    hint: "Una noche para recordar · Toca para abrir",
    envelopeTitle: "Mis XV Años",
    envelopeName: "Emma Maité"
  },

  /* ---------- Portada principal (hero) con video ----------
     video: video de fondo de la pantalla principal (bucle, silenciado).
     poster: imagen que se muestra mientras carga el video. */
  portada: {
    video: "assets/portada.mp4",
    poster: "assets/imagenes/portada-poster.jpg"
  },

  /* ---------- Quinceañera ---------- */
  quinceanera: {
    firstName: "Emma Maité",      // Nombre en caligrafía (hero)
    lastName: "Velardez",         // Apellidos en mayúsculas
    shortName: "Emma Maité"       // Nombre para mensajes de WhatsApp
  },

  /* ---------- Fecha y hora del evento ----------
     dateISO: fecha real con zona horaria (cuenta regresiva y calendario).
     month / day / time: lo que se muestra en pantalla.
     El día de la semana (Sábado, Domingo...) se calcula solo.
     Evento: sábado 30 de enero de 2027, 22:00 (hora de Argentina). */
  event: {
    dateISO: "2027-01-30T22:00:00-03:00",
    month: "Enero",
    day: "30",
    year: "2027",
    time: "22:00",
    timezone: "America/Argentina/Buenos_Aires",
    durationHours: 5,
    calendarTitle: "XV Años de Emma Maité",
    calendarDetails: "Acompáñame a celebrar mis XV Años. ¡Te espero!",
    /* Link directo de Google Calendar para el botón "Agregar al calendario".
       Si queda vacío, el enlace se genera automáticamente con dateISO y el lugar. */
    calendarUrl: "https://calendar.google.com/calendar/event?action=TEMPLATE&tmeid=Nm11OXU5MTU2bjY0dDBzcGtsaTRhZWFwaXUgbHVub2Nvb3JwQG0&tmsrc=lunocoorp%40gmail.com"
  },

  /* ---------- Mensaje de la invitación ---------- */
  invitation: {
    text1: "Con la bendición de Dios y el amor de mis padres, llego con alegría a este momento de mi vida, dejando atrás mi infancia y comenzando una nueva etapa llena de sueños.",
    text2: "Acompáñame a celebrar el inicio de este camino bajo el brillo de una noche inolvidable."
  },

  /* ---------- Lugar (fiesta) ----------
     addressHTML: si queda vacío, no se muestra la línea de dirección.
     mapsUrl: enlace del botón "Ver ubicación". */
  venue: {
    line1: "Coyote",
    line2: "Night Club",
    addressHTML: "",
    mapsUrl: "https://maps.app.goo.gl/JQRJWRqTbyb1KrbC8?g_st=aw",
    button: "Ver ubicación"
  },

  /* ---------- Dress code ---------- */
  dressCode: {
    title: "Dress Code",
    script: "Elegante",
    text: "La noche brilla con elegancia. Trajes impecables, vestidos sofisticados y mucho glamour para iluminar la pista.",
    paletteTitle: "Colores reservados",
    colors: [
      { name: "Celeste",       hex: "#8ec5e8" },
      { name: "Azul", hex: "#000ed5" },
      { name: "Plateado", hex: "#d1d1d1" },
      { name: "Blanco",        hex: "#ffffff" }
    ],
    note: "El celeste, el azul plateado y el blanco estarán reservados exclusivamente para la quinceañera. Agradecemos evitar el uso de estos colores en su vestimenta."
  },

  /* ---------- Regalos ----------
     Solo transferencia: se muestra el alias y un botón para copiarlo.
     text admite HTML (por ejemplo <br> para saltos de línea).
     alias: alias de la cuenta que se muestra y se copia.
     copyButton / copiedText / copyErrorText: textos del botón de copiar. */
  gifts: {
    title: "Regalos",
    text: "Quiero que sepas que tu presencia es lo más importante en mi fiesta. Si deseas hacerme un presente, podés hacerlo por transferencia a mi cuenta:",
    aliasLabel: "Alias",
    alias: "emma.27.vz.mp",
    copyButton: "Copiar alias",
    copiedText: "¡Alias copiado!",
    copyErrorText: "No se pudo copiar. Seleccionalo manualmente."
  },

  /* ---------- QR de recuerdos y álbum ----------
     qrImage: imagen del código QR ya hecha (se muestra tal cual).
          Si queda vacío, el código se genera automáticamente con url.
     url: enlace al álbum compartido (Google Drive).
          Se usa para el botón "Abrir álbum" (y para el QR generado).
     availableFrom: fecha ISO en la que se habilita el QR (null = siempre visible).
     button: texto del botón que abre el álbum.
     caption: texto que aparece debajo. */
  memories: {
    title: "Código QR",
    subtitle: "Recuerdos",
    qrImage: "assets/imagenes/qr.webp",
    url: "https://drive.google.com/drive/folders/1Yik-lNjJifQ13SmDMtZgtMCtgDCWMLg",
    button: "Abrir álbum",
    availableFrom: null,
    lockedText: "El código estará disponible el día del evento",
    text: "¿Hiciste una foto increíble? Súbela aquí escaneando este código y compártela con todos.",
    caption: "Código QR disponible el 30 de enero"
  },

  /* ---------- Playlist ----------
     theme: tema musical destacado en la sección.
     whatsapp / whatsapp2: números que reciben las recomendaciones
       (formato internacional, solo números; whatsapp2 es opcional).
     endpoint: opcional (Formspree, Apps Script...) para recibir los enlaces. */
  playlist: {
    title: "Playlist",
    subtitle: "¡Entre todos armaremos la mejor velada,<br>qué música recomiendas?",
    theme: "Sky Full Star",
    cta: "Recomienda un enlace",
    placeholder: "Pega el enlace (Spotify, YouTube…)",
    button: "Recomendar",
    thanksTitle: "¡Gracias!",
    thanksText: "Tu recomendación ha sido guardada",
    again: "Otra recomendación",
    whatsapp: "543832476340",
    whatsapp2: "",
    endpoint: ""
  },

  /* ---------- Trivia ----------
     ¿Qué tanto me conoces? Una pregunta por pantalla, con resultado final.
     questions: cada pregunta con sus opciones y correct (índice de la opción
       correcta empezando en 0: 0 = A, 1 = B, 2 = C, 3 = D).
     results: mensaje según la cantidad de respuestas correctas ("0" a "3").
     whatsapp: número que recibe el resultado (formato internacional, solo números).
     whatsappButton / whatsappMessage: botón y mensaje para enviar el resultado
       ({nombre}, {score}, {total} y {mensaje} se reemplazan solos). */
  trivia: {
    title: "Trivia",
    subtitle: "¿Qué tanto me conoces?",
    progressLabel: "Pregunta {n} de {total}",
    correctText: "¡Correcto!",
    wrongText: "Casi… la respuesta correcta era «{respuesta}».",
    nextButton: "Siguiente",
    resultButton: "Ver resultado",
    againButton: "Intentar de nuevo",
    scoreLabel: "Respuestas correctas",
    whatsapp: "543832476340",
    whatsappButton: "Enviar resultado por WhatsApp",
    whatsappMessage: "¡Hola! Hice la trivia de los XV Años de {nombre} y obtuve {score}/{total}. {mensaje}",
    questions: [
      {
        question: "¿Cuál es mi color favorito?",
        options: ["Celeste", "Rosado", "Lila", "Negro"],
        correct: 1
      },
      {
        question: "¿Cuál es mi comida favorita?",
        options: ["Milanesa con papas", "Pizza", "Puchero de pollo", "Empanadas"],
        correct: 2
      },
      {
        question: "¿Cuál es mi mayor sueño?",
        options: ["Ser influencer", "Ser bailarina profesional de folklore", "Conocer el Caribe", "Viajar por el mundo"],
        correct: 3
      }
    ],
    results: {
      "0": "¿En serio? Parece que apenas me conoces, tenemos mucho de qué hablar...",
      "1": "Mmm, algo me conoces, pero falta...",
      "2": "¡Casi! Me conoces bastante bien",
      "3": "¡Me conoces mejor que nadie! Sos de mis personas favoritas"
    }
  },

  /* ---------- Confirmación de asistencia ----------
     deadlineLabel: fecha límite que se muestra en pantalla.
     deadlineISO: fecha y hora reales en las que se cierra la confirmación.
     deadlineText: texto principal ({fecha} se reemplaza por deadlineLabel).
     closedText: mensaje que se muestra cuando el plazo ya terminó.
     whatsapp: número que recibe las confirmaciones (ej. "543832476340").
     Si whatsapp y endpoint quedan vacíos, la confirmación solo se guarda
     en el dispositivo del invitado. */
  rsvp: {
    title: "Asistencia",
    deadlineLabel: "10 de enero",
    deadlineISO: "2027-01-10T23:59:59-03:00",
    deadlineText: "Confirma tu presencia hasta el {fecha}",
    closedText: "El plazo para confirmar asistencia finalizó el {fecha}.",
    text: "Confirma tu lugar en este día especial.",
    button: "Confirmar",
    whatsapp: "543832476340",
    endpoint: ""
  },

  /* ---------- Música de fondo ----------
     src: archivo de audio que empieza a sonar al abrir el sobre ("Abrir invitación").
     En la invitación aparece un botón arriba a la derecha para
     pausar / reanudar la música. Si src queda vacío, el botón no aparece. */
  music: {
    src: "assets/musica.mp3",
    volume: 0.65,
    autoplayOnOpen: true
  },

  footer: {
    meta: "Mis XV Años · Emma Maité",
    credit: "Hecha a medida con HTML, CSS y JavaScript"
  }
};
