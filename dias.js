// ============================================================================
// Contenido de los 24 días — Calendario de Adviento de Porotita (Francisca)
// ============================================================================
// Nota: Los días que aún tienen ilustración, video o foto pendiente usan
// marcadores visuales limpios en assets/*.svg para que puedas reemplazarlos
// por tus archivos reales (.jpg / .mp4) cuando los tengas listos.

const CALENDARIO_CONFIG = {
  year: 2026,
  month: 11, // 11 = Diciembre en JavaScript (0-indexado)
  // Opcional: pega aquí tu endpoint de Formspree / Google Apps Script / Webhook
  // para recibir automáticamente las respuestas de los días 6, 12 y 22.
  responsesWebhookUrl: "",
  // Cambiar a true solo si quieres probar todas las puertas sin esperar al día del mes
  previewAllDays: false
};

const DIAS_ADVIENTO = [
  {
    day: 1,
    title: "Día 1 · Bienvenida a diciembre",
    type: "memory",
    image: "assets/dia1.svg",
    caption: "Nuestro comienzo de diciembre juntos",
    body: "¡Feliz inicio de diciembre, mi Porotita! Hoy empieza este pequeño calendario pensado solo para ti. Quiero que cada día hasta Navidad tengas un detallito, un recuerdo o una excusa para sonreír juntos, tú, yo y nuestra Aylin. Gracias por hacer que este año sea tan especial."
  },
  {
    day: 2,
    title: "Día 2 · Comodín libre",
    type: "voucher",
    voucherLabel: "VALE CANJEABLE",
    voucherTitle: "Vale por «Sí a lo que pidas»",
    voucherSubtitle: "Un comodín de decisión libre, sin peros ni excusas. Tú mandas y se hace.",
    voucherNote: "Válido cuando tú quieras activarlo 💚"
  },
  {
    day: 3,
    title: "Día 3 · Ese paseo improvisado",
    type: "memory",
    image: "assets/dia3.svg",
    caption: "Museo, playa, la Nani y mini donas",
    body: "Me acuerdo demasiado de ese día cuando fuimos al museo, después terminamos en la playa, pasamos con la Nani y cerramos comiendo mini donas. Son de esos momentos simples que no necesitan gran planificación para quedar guardados como mis favoritos contigo."
  },
  {
    day: 4,
    title: "Día 4 · Mañana regaloneada",
    type: "voucher",
    voucherLabel: "VALE CANJEABLE",
    voucherTitle: "Vale por desayuno en la cama",
    voucherSubtitle: "Preparado por mí con todo lo rico que te gusta, sin que tengas que mover un dedo.",
    voucherNote: "Tú eliges el día y la hora para cobrarlo ☕🥐"
  },
  {
    day: 5,
    title: "Día 5 · Naranja entera",
    type: "memory",
    image: "assets/dia5.svg",
    caption: "Fuerte, capaz y completa",
    body: "Hoy solo quería recordarte lo increíble y valiosa que eres. No eres la mitad de nadie: eres una naranja entera, fuerte, capaz y llena de luz propia. Admiro muchísimo cómo sales adelante en todo y me siento muy afortunado de caminar a tu lado."
  },
  {
    day: 6,
    title: "Día 6 · Duelo relámpago",
    type: "quickDuel",
    intro: "Elige rápido sin darle muchas vueltas: ¿qué prefieres en cada ronda?",
    rounds: [
      {
        question: "Para el almuerzo de hoy, ¿qué gana?",
        optionA: "Fideos con salsa",
        optionB: "Puré con algo rico"
      },
      {
        question: "Plan ideal para una tarde libre:",
        optionA: "Manta, sillón y serie",
        optionB: "Salir a dar una vuelta"
      },
      {
        question: "Antojo dulce de emergencia:",
        optionA: "Chocolate",
        optionB: "Helado o mini donas"
      },
      {
        question: "En el mundo mágico:",
        optionA: "Sala común de Slytherin",
        optionB: "Paseo por Hogsmeade"
      },
      {
        question: "Para terminar el día:",
        optionA: "Dormir temprano abrazados",
        optionB: "Quedarnos conversando hasta tarde"
      }
    ]
  },
  {
    day: 7,
    title: "Día 7 · Justo antes de preguntarte",
    type: "memory",
    romanticTheme: true,
    image: "assets/dia7.svg",
    caption: "El día del museo antes de pedirte pololeo",
    body: "Esta foto me encanta porque guarda exactamente lo que sentía ese día: estábamos en el museo y yo ya tenía la cabeza y el corazón puestos en pedirte pololeo en tu pieza. Estaba nervioso y feliz al mismo tiempo, sabiendo que quería empezar esta historia contigo."
  },
  {
    day: 8,
    title: "Día 8 · Cine en casa",
    type: "voucher",
    voucherLabel: "VALE CANJEABLE",
    voucherTitle: "Vale por noche de película en casa",
    voucherSubtitle: "Tú eliges la película (sin reclamos) y yo me encargo de las palomitas, el picoteo y algo rico para tomar.",
    voucherNote: "Incluye manta y pausa oficial para ir al baño 🍿🎬"
  },
  {
    day: 9,
    title: "Día 9 · Cita secreta",
    type: "voucher",
    voucherLabel: "VALE SORPRESA",
    voucherTitle: "Vale por cena sorpresa",
    voucherSubtitle: "Ya tengo pensado un lugar especial para llevarte a comer rico y pasar un rato mágico juntos.",
    voucherNote: "Canjeable cualquier día de diciembre cuando nos acomode mejor ✨"
  },
  {
    day: 10,
    title: "Día 10 · Un mensaje especial para ti",
    type: "video",
    videoUrl: "",
    placeholderText: "Aquí irá el video especial que estoy preparando para ti. Apenas lo suba a assets/dia10.mp4 o enlace, aparecerá directo aquí.",
    body: "Quería dejarte este espacio reservado para un saludo especial pensado para ti."
  },
  {
    day: 11,
    title: "Día 11 · Un dibujo hecho para ti",
    type: "memory",
    image: "assets/dia11.svg",
    caption: "Ilustración especial en camino",
    body: "Este espacio guarda un dibujo hecho especialmente para ti, con todo el cariño que te tengo y los detalles que nos representan."
  },
  {
    day: 12,
    title: "Día 12 · Rompecabezas de nuestra historia",
    type: "puzzleTrivia",
    revealImage: "assets/dia12.svg",
    revealMessage: "¡Completaste todas las piezas! Cada recuerdo contigo vale oro para mí 💚",
    questions: [
      {
        question: "¿En qué curso estábamos cuando nos conocimos?",
        options: ["Cuarto básico", "Séptimo básico", "Primero medio"],
        correctIndex: 0
      },
      {
        question: "¿Cuál fue el dulce estrella después de aquel paseo al museo y la playa?",
        options: ["Churros", "Mini donas", "Waffles"],
        correctIndex: 1
      },
      {
        question: "¿Dónde te pedí que fueras mi polola?",
        options: ["En la playa", "En el cine", "En tu pieza"],
        correctIndex: 2
      },
      {
        question: "¿Cuál es nuestra casa en Hogwarts?",
        options: ["Slytherin", "Gryffindor", "Ravenclaw"],
        correctIndex: 0
      }
    ]
  },
  {
    day: 13,
    title: "Día 13 · Nuestra canción",
    type: "song",
    romanticTheme: true,
    songTitle: "TQM",
    artist: "Rawayana",
    audio: "assets/dia13.mp3",
    spotifyUrl: "https://open.spotify.com/search/TQM%20Rawayana",
    image: "assets/dia13.jpg",
    body: "Elegí esta canción porque cada vez que la escucho me recuerda lo bien que se siente estar contigo, nuestra complicidad y lo mucho que te quiero. Dale play y quédate con este pedacito de mí hoy."
  },
  {
    day: 14,
    title: "Día 14 · Cero estrés",
    type: "voucher",
    voucherLabel: "VALE CANJEABLE",
    voucherTitle: "Vale por sesión de masaje y relax",
    voucherSubtitle: "Un rato dedicado 100% a que descanses, te desconectes y te dejes regalonear sin preocuparte de nada.",
    image: "assets/dia14.jpg",
    voucherNote: "Incluye mascarilla facial y ambiente tranquilo 🧖‍♀️💚"
  },
  {
    day: 15,
    title: "Día 15 · Antojo asegurado",
    type: "giftcard",
    cardTheme: "mint-green",
    cardLabel: "GIFT CARD",
    cardTitle: "Vale por comidita del San Camilo",
    cardSubtitle: "Listo para canjear por algo bien rico cuando te dé el antojo 💚"
  },
  {
    day: 16,
    title: "Día 16 · Panorama navideño",
    type: "voucher",
    voucherLabel: "DOBLE INVITACIÓN",
    voucherTitle: "2 Entradas · Paseo «Navidad iluminada»",
    voucherSubtitle: "Dos invitaciones listas para ir juntos a recorrer las luces y disfrutar el espíritu navideño.",
    voucherNote: "Válido para ti y para mí · Diciembre 2026 🎄✨"
  },
  {
    day: 17,
    title: "Día 17 · Tú eliges el destino",
    type: "vipPass",
    passBadge: "PASE VIP",
    passTitle: "Salida a libre elección",
    passSubtitle: "Tú eliges el lugar o a dónde vamos a comer y se hace realidad, sin peros."
  },
  {
    day: 18,
    title: "Día 18 · Noche gourmet",
    type: "specialCard",
    cardTheme: "luxury-dinner",
    cardBadge: "VALE ESPECIAL",
    cardTitle: "Cena de lujo en casa",
    cardSubtitle: "Elegimos algo bien rico y lo preparamos juntos con calma en casa."
  },
  {
    day: 19,
    title: "Día 19 · Nuestra foto más antigua",
    type: "memory",
    image: "assets/dia19.jpg",
    caption: "De cuarto básico a ser pareja",
    body: "Sin pensarlo, esta foto hoy en día se convierte en algo súper importante, porque no tenemos más fotos de nosotros chicos y nos conocemos hace muchísimos años. Es increíble ver cómo hemos cambiado físicamente y cómo ha ido cambiando nuestra relación con el tiempo. Desde cuarto básico, cuando nos conocimos, de alguna forma siempre hemos estado cercanos, nos hemos visto y compartido la misma sala, hasta tener esta foto tan antigua y terminar hoy siendo pareja. Me sorprende y me encanta ver cómo durante tantos años hemos estado tan cerca y juntos."
  },
  {
    day: 20,
    title: "Día 20 · Comodín anti-estrés",
    type: "specialCard",
    cardTheme: "spa-day",
    cardBadge: "COMODÍN SPA",
    cardTitle: "Día estresado: yo me encargo",
    cardSubtitle: "Cuando tengas un día pesado o agotador, puedes canjear este vale y te prepararé un día relajante donde yo haré todo y te ayudaré a relajarte."
  },
  {
    day: 21,
    title: "Día 21 · Búsqueda del tesoro",
    type: "treasureHunt",
    clueTitle: "Misión secreta en casa",
    clueText: "Tu primera pista está escondida al interior de tu clóset. Búscala bien y sigue el rastro hasta encontrar tu regalo.",
    hidingSpotHint: "Pista #1: Interior de tu clóset"
  },
  {
    day: 22,
    title: "Día 22 · ¿Qué preferirías?",
    type: "wouldYouRather",
    body: "Elige la que más te tinca en cada ronda.",
    questions: [
      {
        question: "¿Qué preferirías para una cita improvisada?",
        optionA: "Que yo planee todo sin que sepas nada",
        optionB: "Decidir juntos en el momento según cómo nos sintamos"
      },
      {
        question: "Si nos escapáramos un fin de semana, ¿qué preferirías?",
        optionA: "Un lugar tranquilo cerca de la naturaleza para desconectar",
        optionB: "Una ciudad o barrio entretenido para caminar y comer rico"
      },
      {
        question: "¿Qué preferirías para una tarde de bajón o sin ganas de salir?",
        optionA: "Que te lleve algo rico y nos quedemos viendo algo tranquilos",
        optionB: "Que te dé espacio y nos veamos después cuando estés más cómoda"
      },
      {
        question: "Para celebrar algo lindo entre los dos, ¿qué preferirías?",
        optionA: "Una salida especial o comida en algún lugar que nos guste",
        optionB: "Un plan más íntimo y relajado entre nosotros"
      }
    ]
  },
  {
    day: 23,
    title: "Día 23 · Antes y ahora",
    type: "timeline",
    phases: [
      {
        id: "antes",
        label: "Antes",
        images: [
          "assets/dia23-antes-1.jpg",
          "assets/dia23-antes-2.jpg",
          "assets/dia23-antes-3.jpg"
        ],
        text: "Esto éramos nosotros antes de conocernos y en nuestra primera foto, en nuestra foto más antigua. Tan pequeños y tan inocentes, sin imaginar hasta dónde llegaríamos el día de hoy. Ni ese niño de esa foto ni esa niñita con lentes se imaginarían todo lo que vendría ni que terminaríamos juntos. Esa primera foto nunca se pensó creyendo que hoy día estaríamos en pareja, ni siquiera estaba planificada una Aylin. Es increíble ver cómo han cambiado las cosas hasta ahora y pensar que estos fueron nuestros inicios cuando pequeños, desde nuestra foto más antigua hasta dónde estamos hoy."
      },
      {
        id: "proceso",
        label: "El proceso",
        images: [
          "assets/dia23-proceso-1.jpg",
          "assets/dia23-proceso-2.jpg"
        ],
        text: "En estas fotos ya éramos amigos y teníamos una amistad muy bonita, donde nos conversábamos todo. Esa foto con los otros chiquillos fue como nuestro primer paseo juntos, y luego irnos a ese carrete en la casa de la mía todo como amigos, sin imaginar que el día de mañana íbamos a ser pareja. Me encanta ver esa foto con esas caras locas disfrutando tanto; agradezco mucho haber tenido esa amistad contigo y seguir siendo amigos, porque quizás si nunca hubiéramos sido los amigos que fuimos y por la razón en que nos conocimos, no hubiéramos llegado hasta donde estamos hoy. Atesoro mucho estos recuerdos de esta salida y estas fotos, que son pocas, pero me llevan directo a ese momento en que éramos solo amigos, y agradezco que esa cercanía no se haya perdido hasta el día de hoy."
      },
      {
        id: "ahora",
        label: "Ahora",
        images: [
          "assets/dia23-ahora-1.jpg",
          "assets/dia23-ahora-2.jpg",
          "assets/dia23-ahora-3.jpg"
        ],
        text: "Qué increíble cómo ahora estamos en esto: en esa primera foto luego de nuestro primer beso y de pasar nuestra primera noche juntos, luego todo ese conjunto de fotos con el que te pedí pololeo donde me dijiste que sí, y ahora estar aquí comiendo juntos en esa última foto, disfrutando, compartiendo y comprando regalos de Navidad para nuestra hija. Es increíble cómo hemos llegado hasta aquí y, revisando todas estas fotos, me quedo asombrado de cómo partimos en esa primera foto con filtro de perro hasta dónde estamos hoy. ¿Cuántos años han pasado? Quién diría que íbamos a llegar acá. Han pasado tantas personas en nuestras vidas, tantos amigos y tantos grupos, y nosotros seguimos acá, juntos desde chiquititos. Han pasado miles de personas y los únicos que nos hemos quedado juntos somos tú y yo, y me encanta que así sea porque eres la mujer que quiero para mi vida. Ojalá este ahora también siga siendo así en un futuro, donde seamos felices tú y yo, tan feliz como me haces ahora."
      }
    ]
  },
  {
    day: 24,
    title: "Día 24 · Feliz Navidad, mi amor",
    type: "memory",
    romanticTheme: true,
    image: "assets/dia24.svg",
    caption: "Carta de Navidad para Porotita",
    body: "Llegamos al último día de este calendario, pero es solo una página más de todo lo que estamos construyendo juntos. Gracias por cada risa, por tu paciencia, por tu forma de querer y por compartir tu vida y la de Aylin conmigo.

(Aquí puedes reemplazar este texto por tu carta larga definitiva de Navidad cuando la tengas lista)."
  }
];
