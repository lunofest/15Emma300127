# Invitación digital · Mis XV Años · Emma Maité Velardez

Invitación web interactiva de una sola página, hecha desde cero con **HTML, CSS y JavaScript** (sin frameworks ni dependencias de pago). Estética noche negra con **paleta monocromática en negro, plateado y blanco**, portada principal con video, música, fotos de recuerdo, bolas de disco decorativas e iconos blancos.

> ✅ Los datos actuales corresponden a la invitación real de **Emma Maité Velardez** (sábado 30 de enero de 2027, 22:00, Coyote Night Club). Todo el contenido editable está centralizado en `assets/js/config.js`.

---

## 1. Cómo verla

- **Rápido:** abre `index.html` en el navegador (doble clic). Necesita internet para cargar las tipografías de Google Fonts.
- **Recomendado (servidor local):** desde la carpeta del proyecto ejecuta uno de estos y abre `http://localhost:8000`:
  - `npx serve .` (requiere Node)
  - `python -m http.server 8000` (requiere Python)
  - Extensión **Live Server** de VS Code.

Al publicarla en cualquier hosting estático (Netlify, Vercel, GitHub Pages, etc.) funciona igual.

---

## 2. Estructura

```
index.html                       Estructura, textos por defecto e íconos SVG
service-worker.js                Caché offline (PWA). Si publicás cambios, subí VERSION (v20 → v21…)
assets/
  portada.mp4                    Video de fondo de la portada principal (hero)
  musica.mp3                     Música de fondo
  css/styles.css                 Estilos, animaciones y responsive
  js/config.js                   ⭐ TODOS los datos editables del evento
  js/app.js                      Lógica: sobre, música, fondo, cuenta regresiva, QR, playlist, RSVP
  js/vendor/qrcode.min.js        Generador de códigos QR (librería MIT, funciona sin internet)
  imagenes/
    bolasdisco.png / .webp       Bolas de disco (original y versión optimizada)
    portada-poster.jpg           Imagen que se muestra mientras carga el video
    qr.webp                      Imagen del código QR del álbum compartido
    iconos/                      Iconos blancos: fiesta, dresscode, album, musica, regalos
    bolas/                       Recortes de bolas para colgantes (webp)
  fotos/
    uno.webp … seis.webp         Seis fotos de recuerdo, repartidas entre secciones
README.md
WhatsApp Video ...mp4            Video de referencia (no se usa dentro de la invitación)
```

---

## 3. Qué incluye

| Sección | Detalle |
|---|---|
| **Sobre de entrada** | Sobre metálico plateado con sello oscuro “XV” y botón **Abrir invitación**. Al pulsarlo se abre, empieza la música y se revela la invitación. |
| **Portada principal (hero) con video** | Video `assets/portada.mp4` a pantalla completa (bucle, silenciado) con “Mis XV Años”, **Emma Maité**, **Velardez**, ornamento y “Desliza”. |
| **Música** | `assets/musica.mp3` suena en bucle al abrir el sobre. Botón arriba a la derecha para **pausar / reanudar** (ecualizador animado / barra diagonal). |
| **Mensaje + fecha** | Dedicatoria + fecha **ENERO / SÁBADO 30 / 22:00 / 2027** (el día de la semana se calcula automáticamente). |
| **Bolas de disco y fotos recuerdo** | Separadores decorativos entre secciones: bolas colgantes, grupo diagonal de bolas y seis fotos de infancia (4 polaroids y 2 arcos con mini bola de disco), alternando izquierda/derecha. |
| **Iconos** | `fiesta.webp` en la cuenta regresiva, `dresscode.webp` en Dress Code, `regalos.webp` en Regalos, `album.webp` en Código QR y `musica.webp` en Playlist. |
| **Cuenta regresiva** | Días, horas, minutos y segundos en tiempo real hasta el **30/01/2027 22:00** (hora de Argentina). |
| **Lugar** | **Coyote Night Club**, botón **Ver ubicación** (Google Maps) y **Agregar al calendario** (Google Calendar). |
| **Dress code** | **Elegante**. Colores reservados: **celeste, azul plateado y blanco**, con barra de muestra y leyenda. |
| **Regalos** | Solo transferencia: mensaje breve, **alias `luno.noe`** en una tarjeta y botón **Copiar alias** (copia al portapapeles y muestra “¡Alias copiado!”). |
| **Código QR y álbum** | Icono de cámara, imagen del QR (`assets/imagenes/qr.webp`) y botón **Abrir álbum**; ambos apuntan al álbum compartido de Google Drive. |
| **Playlist** | Tema musical destacado **Sky Full Star** + formulario para recomendar un enlace. Al recomendar se abre **WhatsApp** con el mensaje listo para enviar al **543816548769**. |
| **Trivia** | **“¿Qué tanto me conoces?”**: 3 preguntas de opción múltiple (una por pantalla). Al elegir se resalta la respuesta correcta y se muestra el feedback; al final aparece el puntaje con el mensaje según las respuestas correctas (0 a 3), botón **Enviar resultado por WhatsApp** al **543832476340** y **Intentar de nuevo**. |
| **Asistencia** | **“Confirma tu presencia hasta el 10 de enero”** (cierre real: 10/01/2027 23:59:59, hora de Argentina). Modal con nombre y sí/no asistirá; al confirmar se genera el mensaje de **WhatsApp** al **543816548769**. Sin límite de personas. |
| **Extras** | Fondo animado en canvas (estrellas, bokeh, polvo, estrella fugaz), cascadas de cristal, animaciones al hacer scroll, responsive (320 px a escritorio), accesibilidad básica, `prefers-reduced-motion` y service worker para uso offline. |

---

## 4. Cómo personalizarla

Todo el contenido se edita en **`assets/js/config.js`**. Valores actuales:

```js
meta: { title: "Mis XV Años · Emma Maité" },
intro: {
  button: "Abrir invitación",
  hint: "Una noche para recordar · Toca para abrir",
  envelopeTitle: "Mis XV Años",
  envelopeName: "Emma Maité"
},
quinceanera: {
  firstName: "Emma Maité",
  lastName: "Velardez",
  shortName: "Emma Maité"
},
event: {
  dateISO: "2027-01-30T22:00:00-03:00",   // sábado 30 de enero de 2027, 22:00 (Argentina)
  month: "Enero", day: "30", year: "2027", time: "22:00",
  timezone: "America/Argentina/Buenos_Aires",
  durationHours: 5,
  calendarTitle: "XV Años de Emma Maité",
  calendarDetails: "Acompáñame a celebrar mis XV Años. ¡Te espero!",
  calendarUrl: "https://calendar.google.com/calendar/event?action=TEMPLATE&tmeid=Nm11OXU5MTU2bjY0dDBzcGtsaTRhZWFwaXUgbHVub2Nvb3JwQG0&tmsrc=lunocoorp%40gmail.com"
},
venue: {
  line1: "Coyote",
  line2: "Night Club",
  addressHTML: "",                        // vacío = no se muestra dirección
  mapsUrl: "https://maps.app.goo.gl/JQRJWRqTbyb1KrbC8?g_st=aw",
  button: "Ver ubicación"
},
dressCode: {
  title: "Dress Code", script: "Elegante",
  colors: [
    { name: "Celeste", hex: "#8ec5e8" },
    { name: "Azul plateado", hex: "#8fa3ba" },
    { name: "Blanco", hex: "#f2f2f2" }
  ],
  note: "El celeste, el azul plateado y el blanco estarán reservados exclusivamente para la quinceañera. Agradecemos evitar el uso de estos colores en su vestimenta."
},
gifts: {
  title: "Regalos",
  text: "Quiero que sepas que tu presencia es lo más importante en mi fiesta. Si deseas hacerme un presente, podés hacerlo por transferencia a mi cuenta:",
  aliasLabel: "Alias",
  alias: "luno.noe",
  copyButton: "Copiar alias",
  copiedText: "¡Alias copiado!",
  copyErrorText: "No se pudo copiar. Seleccionalo manualmente."
},
memories: {
  title: "Código QR", subtitle: "Recuerdos",
  qrImage: "assets/imagenes/qr.webp",
  url: "https://drive.google.com/drive/folders/1Yik-lNjJifQ13SmDMtZgtMCtgDCWMLg",
  button: "Abrir álbum",
  availableFrom: null,
  caption: "Código QR disponible el 30 de enero"
},
playlist: {
  theme: "Sky Full Star",
  whatsapp: "543816548769",
  whatsapp2: "",
  endpoint: ""
},
rsvp: {
  deadlineLabel: "10 de enero",
  deadlineISO: "2027-01-10T23:59:59-03:00",
  deadlineText: "Confirma tu presencia hasta el {fecha}",
  closedText: "El plazo para confirmar asistencia finalizó el {fecha}.",
  whatsapp: "543816548769",
  endpoint: ""
},
music: { src: "assets/musica.mp3", volume: 0.65, autoplayOnOpen: true },
footer: { meta: "Mis XV Años · Emma Maité", credit: "Hecha a medida con HTML, CSS y JavaScript" }
```

### Notas de personalización
- **Fecha:** `dateISO` es el dato real para la cuenta regresiva; `month/day/year/time` son los textos visibles. El día de la semana se calcula solo. Zona horaria de Argentina: `-03:00`.
- **Agregar al calendario:** el botón usa el enlace directo de Google Calendar configurado en `event.calendarUrl`. Si ese campo queda vacío, el enlace se genera automáticamente con `dateISO`, duración y lugar.
- **Lugar:** si `addressHTML` queda vacío, la línea de dirección se oculta. `buildCalendarUrl()` arma la ubicación del calendario solo con los datos cargados.
- **Colores reservados:** la barra y la leyenda se generan desde `dressCode.colors`; `note` admite el texto que quieras.
- **Regalos:** `gifts.text` admite HTML (por ejemplo `<br>` para saltos de línea). `gifts.alias` es el alias que se muestra y se copia con el botón **Copiar alias** (`gifts.copyButton`, `gifts.copiedText` y `gifts.copyErrorText` cambian los textos). Si `alias` queda vacío, la tarjeta y el botón se ocultan.
- **Álbum:** `memories.qrImage` es la imagen del QR ya hecha (`assets/imagenes/qr.webp`); si se deja vacía, el código se genera automáticamente con `memories.url`. `memories.url` alimenta el botón **Abrir álbum** y `memories.button` cambia su texto. `availableFrom` permite bloquear el QR hasta una fecha (el botón sigue visible).
- **Trivia:** `trivia.questions` guarda cada pregunta, sus opciones y `correct` (índice de la respuesta correcta: 0 = A, 1 = B, 2 = C, 3 = D). `trivia.results` define el mensaje para 0, 1, 2 y 3 respuestas correctas. `trivia.whatsapp` es el número que recibe el resultado y `trivia.whatsappMessage` el mensaje (acepta `{nombre}`, `{score}`, `{total}` y `{mensaje}`).
- **Playlist:** `theme` es el tema musical destacado; `whatsapp` (y opcionalmente `whatsapp2`) reciben las recomendaciones por WhatsApp. `endpoint` es opcional.
- **Confirmación:** `whatsapp` recibe las confirmaciones; `deadlineISO` cierra el formulario automáticamente y muestra `closedText`. Si no hay WhatsApp ni endpoint, solo se guarda en el dispositivo y aparece un aviso de demostración.
- **Fotos recuerdo:** están en `assets/fotos/` (`uno.webp` … `seis.webp`). Se pueden cambiar por otras manteniendo el nombre; tamaño, inclinación y velocidad se ajustan con `--w`, `--rot`, `--dur` y `--delay` en cada `<figure class="snap">` de `index.html`.
- **Bolas de disco:** los separadores están en `index.html` con ids `bolas-1`, `bolas-2` y `bolas-3`.
- **Iconos:** están en `assets/imagenes/iconos/`. Para cambiar uno, reemplaza el archivo o el `src` en `index.html` (tamaños en `styles.css`: `.countdown__icon`, `.dresscode__art`, `.gifts__icon`, `.memories__icon`, `.icon-badge`).
- **OPEN GRAPH pendiente:** `og:title` y `og:image:alt` ya dicen “Emma Maité - Mis XV Años”, pero `og:url` y `og:image` siguen apuntando al repositorio anterior (`lunofest.github.io/15Candela060926/…`). Actualízalos cuando tengas la URL final y sube `assets/imagenes/miniatura.png` (1200×630) al nuevo repo.

---

## 5. Respuestas y WhatsApp

- **Playlist:** al pulsar **Recomendar**, se valida el enlace, se guarda una copia local (`xv_playlist_v1`) y se abre WhatsApp (`wa.me/543816548769`) con el mensaje: *“¡Hola! Para la playlist de los XV Años de Emma Maité quiero recomendar este tema: …”*. La pantalla de agradecimiento indica que se abrió WhatsApp. Si preferís no usar WhatsApp, deja `whatsapp` vacío y configura `endpoint` o se guardará solo localmente.
- **Asistencia:** al confirmar, se guarda localmente (`xv_rsvp_v1`) y aparece el botón **Enviar por WhatsApp** con el mensaje armado al **543816548769**. Si el plazo (`deadlineISO`) ya pasó, el botón de la sección queda desactivado y se muestra que el plazo finalizó.
- **Endpoint opcional:** para recibir por correo (Formspree, Getform, Apps Script) pega la URL en `playlist.endpoint` / `rsvp.endpoint`. Ejemplo con Formspree: crea un formulario gratuito en [formspree.io](https://formspree.io), copia `https://formspree.io/f/xxxxxxx` y pégalo en el campo.

---

## 6. Publicar

1. **Netlify Drop:** [app.netlify.com/drop](https://app.netlify.com/drop) → arrastra la carpeta (sin el video de referencia `WhatsApp Video...mp4`).
2. **Vercel / GitHub Pages:** sube el proyecto; es estático, no requiere build.
3. **Dominio propio:** agrégalo en el panel del hosting y sigue las instrucciones de DNS.

> **Service worker:** `service-worker.js` usa caché primero. Cada vez que publiques cambios, sube `VERSION` (ahora `v20`) para que los visitantes reciban la versión nueva. En local (`http`/`file:`) se desactiva solo.

Al publicar, actualiza `og:url` y `og:image` en `index.html` con la URL final y la miniatura.

---

## 7. Notas sobre los datos aplicados

- **Nombre:** Emma Maité Velardez. Hero: “Emma Maité” en caligrafía + “VELARDEZ” en mayúsculas; título y sobre actualizados.
- **Temporizador:** `2027-01-30T22:00:00-03:00` → sábado 30 de enero de 2027, 22:00. Zona horaria `America/Argentina/Buenos_Aires` (por los códigos +54 de los WhatsApp).
- **Frase principal y frase final:** se mantuvieron las que ya estaban.
- **Misa e Itinerario:** no incluidos (no se crearon secciones).
- **Lugar:** Coyote Night Club; sin dirección visible (no fue provista) y con el enlace de Google Maps indicado.
- **Regalos:** se dejó únicamente la transferencia: texto breve, alias **`luno.noe`** y botón **Copiar alias** debajo (con aviso de copiado). Se quitaron las menciones a mesa de regalos y urna.
- **Playlist:** tema musical **Sky Full Star**; las recomendaciones se envían al WhatsApp **543816548769**. No se especificó un segundo número, por lo que se usa solo ese.
- **Dress code:** Elegante; colores reservados/prohibidos para invitados: celeste, azul plateado y blanco.
- **Álbum:** el QR y el botón **Abrir álbum** apuntan al Drive compartido: `https://drive.google.com/drive/folders/1Yik-lNjJifQ13SmDMtZgtMCtgDCWMLg`.
- **Confirmación:** plazo visible “hasta el 10 de enero” y cierre real el 10/01/2027 23:59:59 (hora de Argentina); confirmaciones por WhatsApp al **543816548769**.
- **Diseño:** paleta negro/plateado/blanco, sobre plateado animado, hero con video, música al abrir el sobre, botón de música arriba a la derecha, bolas de disco y fotos entre secciones, iconos blancos en las secciones, trivia de 3 preguntas antes de Asistencia.
- **Trivia:** se agregó entre Playlist (después de la foto) y Asistencia, con las 3 preguntas y los 4 resultados indicados. Al responder se marca la opción correcta, se muestra la respuesta correcta si se falló y al final el botón **Enviar resultado por WhatsApp** abre `wa.me/543832476340` con el puntaje y el mensaje.
- **Open Graph:** título y alt actualizados a Emma Maité; `og:url` y `og:image` quedaron pendientes de la URL/miniatura definitivas.

---

## 8. Checklist antes de publicar

- [ ] Subir el proyecto y actualizar `og:url`, `og:image` y la miniatura `1200×630`.
- [ ] Subir `VERSION` del service worker si ya estaba publicado antes.
- [ ] Probar en el celular: sobre → **Abrir invitación**, música (pausar/reanudar), cuenta regresiva, **Ver ubicación**, **Agregar al calendario**, QR y **Abrir álbum**, playlist (abre WhatsApp), confirmación (abre WhatsApp).
- [ ] Verificar que el álbum de Drive permita ver/subir fotos a quien tenga el enlace.
- [ ] (Opcional) Agregar dirección si quieren mostrarla.

---

Hecho a medida con HTML, CSS y JavaScript. Librería QR: [`qrcode-generator`](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
