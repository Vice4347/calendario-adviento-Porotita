// ============================================================
// ARCHIVO DE CONTENIDO DEL CALENDARIO DE ADVIENTO · POROTITA
// ============================================================

const CALENDAR_CONFIG = {
  year: 2026,
  month: 11, // 11 = Diciembre en JavaScript
  totalDays: 24,
  recipientName: "Porotita",
  signOff: "Con cariño, tu mago favorito",
  introText:
    "Este diciembre, cada día tienes un pequeño hechizo y una sorpresa hasta Navidad. Abre una puerta por día… sin usar Giratiempos.",
  gateKicker: "KING'S CROSS · DICIEMBRE 2026",
  gateHeadline: "Un boleto mágico\nte espera al otro lado",
  skipWelcomeGate: false,
  // Opcional: pega aquí la URL de Formspree o Google Apps Script para recibir respuestas
  responsesWebhookUrl: ""
};

const DAYS_CONTENT = {
  1: {
    title: "Día 1: Llegamos a Hogwarts 🐍",
    icon: "🐍",
    image: "assets/dia1.jpg",
    message:
      "Hoy empieza diciembre y quise traerte desde el Andén 9 ¾ hasta este rincón de Slytherin para acompañarte cada día hasta Navidad.\n\nQué lindo empezar este mes contigo y con nuestra Aylin ✨",
    voucher: null
  },
  2: {
    title: "Día 2: Decreto de Slytherin 🎟️",
    icon: "✨",
    image: null,
    message:
      "Para el segundo día no quería darte algo para mirar, sino un decreto real que puedas usar cuando tú quieras.",
    voucher: {
      title: "VALE POR UN «SÍ A LO QUE PIDAS»",
      description:
        "Válido por un deseo, antojo, panorama o capricho sin peros ni excusas. Tú mandas, yo cumplo."
    }
  },
  3: {
    title: "Día 3: Playa, la Nani y mini donas",
    icon: "💋",
    image: "assets/dia3.jpg",
    message:
      "Un recuerdo que guardo con muchísimo cariño de cuando recién nos estábamos conociendo, creo que era nuestro primer mes. Habíamos recién vuelto de la playa donde pasó nuestro primer beso, invitamos a la Nani a la casa a cocinar, creo que unas mini donas, y nos sacamos esta foto donde quedé todo marcado de labial y tú aún tenías las conchitas en el pelo, aunque acá no se vean. Es de las únicas fotos que tenemos los tres y hace rato no la vemos, me gustaría que nos volviéramos a juntar y quizás volver a ir a la playa con ella.",
    voucher: null
  },
  4: {
    title: "Día 4: Mañana regaloneada",
    icon: "☕",
    image: null,
    message: "Un despertar tranquilo para que partas el día sin apuros.",
    voucher: {
      kicker: "TICKET OFICIAL · SERVICIO A LA HABITACIÓN",
      title: "VALE POR DESAYUNO EN LA CAMA",
      description:
        "Preparado por mí con todo lo rico que te gusta, sin que tengas que mover un dedo.",
      stubIcon: "🥐",
      code: "TICKET #04"
    }
  },
  5: {
    title: "Día 5: La fuerza con la que sales adelante",
    icon: "🧡",
    image: "assets/dia5.jpg",
    message:
      "Nunca me voy a cansar de recordarte y valorar lo fuerte y valiente que eres ante todo lo que te ha tocado vivir. Siempre has tenido esa fuerza para levantarte todos los días y salir adelante pase lo que pase, incluso con tu hija y con tantas complejidades en el camino, lográndolo siempre y volviendo a sacar una sonrisa, a reírte y a ser feliz aunque a veces cueste mucho. Te digo que eres un poco amachada en el mejor sentido, porque tienes una fortaleza enorme que admiro un montón. Tú nunca vas a ser solo media naranja, porque eres una naranja entera, puedes sola, y me encanta verte resolver y seguir adelante con tanta garra.",
    voucher: null
  },
  6: {
    title: "Día 6: Duelo relámpago",
    icon: "⚡",
    gameType: "swipeDuel",
    message: "Desliza la tarjeta a la izquierda o a la derecha (o toca una opción) en cada ronda:",
    rounds: [
      {
        category: "Complicidad / dinámica",
        question: "Complicidad / dinámica",
        optionA: "Debate rápido riéndose hasta tarde 🗣️😂",
        optionB: "Abrazo largo en silencio sin decir nada 🤗✨"
      },
      {
        category: "Relación / planes",
        question: "Relación / planes",
        optionA: "Fin de semana de escapada/paseo juntos 🚗🌲",
        optionB: "Maratón de series/pelis con picoteo en casa 🍿🛋️"
      },
      {
        category: "Magia / Slytherin",
        question: "Magia / Slytherin",
        optionA: "Plan astuto y bien calculado de Slytherin 🐍♟️",
        optionB: "Improvisación total saltándose las reglas ⚡🎲"
      },
      {
        category: "Cuidado / mimos",
        question: "Cuidado / mimos",
        optionA: "Que te consientan con masajes/regaloneo cuando estás cansada 💆‍♀️💛",
        optionB: "Que te preparen algo rico para comer/tomar 🍵🍰"
      },
      {
        category: "Ritmo de cita",
        question: "Ritmo de cita",
        optionA: "Panorama improvisado sobre la marcha ✨",
        optionB: "Plan ya armado de antes 📋"
      }
    ],
    voucher: null
  },
  7: {
    title: "Día 7: El día del museo",
    icon: "💗",
    romantic: true,
    image: "assets/dia7.jpg",
    message:
      "Esta foto es de cuando fuimos al museo, justo antes de pedirte pololeo en tu pieza. Estaba muy nervioso y contentísimo de pasar el día contigo y sacarte mil fotos, pero por dentro estaba a mil planificando todo y tratando de que no notaras nada. Fue uno de los mejores días de mi vida porque ese día te convertiste en mi novia, y cuando me dijiste que sí sentí una alegría y una emoción enormes que nunca voy a olvidar.",
    voucher: null
  },
  8: {
    title: "Día 8: Noche de película en casa",
    icon: "🎬",
    image: null,
    message: "Tú eliges la película (sin reclamos) y yo pongo todo lo demás.",
    voucher: {
      kicker: "TICKET OFICIAL · FUNCIÓN PRIVADA",
      title: "VALE POR NOCHE DE PELÍCULA EN CASA",
      description:
        "Incluye palomitas, picoteo, algo rico para tomar, manta y pausa oficial.",
      stubIcon: "🍿",
      code: "TICKET #08"
    }
  },
  9: {
    title: "Día 9: Salida a una cena sorpresa",
    icon: "✨",
    image: null,
    message:
      "Ya tengo pensado un lugar especial para llevarte a comer rico. Puedes canjearlo en cualquier día según cómo se den las fechas complejas de diciembre.",
    voucher: {
      kicker: "TICKET OFICIAL · INVITACIÓN ESPECIAL",
      title: "VALE POR SALIDA A UNA CENA SORPRESA",
      description:
        "Canjeable en cualquier día que tú decidas y nos acomode mejor.",
      stubIcon: "🍽️",
      code: "TICKET #09"
    }
  },
  10: {
    title: "Día 10: Te dedico esta canción · TQM",
    icon: "🎵",
    romantic: true,
    image: "assets/dia13.jpg",
    audio: "assets/dia13.mp3",
    spotifyUrl: "https://open.spotify.com/intl-es/track/3D1xroTmM8PYOcSEhuhhPz?si=7fd21453aa1d45c5",
    message:
      "Esta canción representa muchas cosas de nosotros juntos, y aunque a veces no combinemos tan bien, te quiero y te amo mucho. Aunque te lo haya dicho miles de veces, te amo muchísimo con todas nuestras diferencias y nuestras complicaciones.",
    voucher: null
  },
  11: {
    title: "Día 11: Dibujo especial",
    icon: "🎨",
    image: "assets/dia11.svg",
    message:
      "Este espacio está preparado para el dibujo especial que hiciste con dedicatoria corta para ella.",
    voucher: null
  },
  12: {
    title: "Día 12: Rompecabezas de nuestra historia",
    icon: "🧩",
    gameType: "puzzleTrivia",
    revealImage: "assets/dia12.jpg",
    revealMessage: "¡Completaste todas las piezas! Cada recuerdo contigo vale oro 💚",
    questions: [
      {
        question: "1. ¿A qué museo te llevé antes de pedirte pololeo?",
        options: [
          "Museo Nacional de Historia Natural",
          "Museo de Artes Visuales",
          "Museo Nacional de Bellas Artes"
        ],
        correctIndex: 2
      },
      {
        question: "2. ¿En qué curso nos vimos por primera vez?",
        options: [
          "3ro Básico",
          "4to Básico",
          "5to Básico"
        ],
        correctIndex: 1
      },
      {
        question: "3. ¿Qué te regalé para Navidad del 2025?",
        options: [
          "Set de Bubbaloo",
          "Calendario de adviento con cosas de maquillaje, etc.",
          "Un vaper"
        ],
        correctIndex: 0
      },
      {
        question: "4. ¿Cuándo fue la primera vez que fuimos a Quintero juntos?",
        options: [
          "Para verano",
          "Para tu cumpleaños",
          "Para vacaciones de invierno"
        ],
        correctIndex: 1
      }
    ],
    voucher: null
  },
  13: {
    title: "Día 13: Nuestro mapa de pololeo ✨",
    icon: "🌌",
    portrait: true,
    image: "assets/mapa-estelar-dia13.png",
    downloadUrl: "assets/mapa-estelar-dia13.png",
    downloadName: "mapa-estelar-dia13.png",
    downloadLabel: "Descargar mapa estelar 📥",
    message:
      "Así estaba el cielo el día en que me aceptaste como tu novio y empezó a escribirse nuestra historia.",
    voucher: null
  },
  14: {
    title: "Día 14: Día de Spa · Cero estrés",
    icon: "🧖‍♀️",
    image: "assets/dia14.jpg",
    message:
      "Un rato dedicado 100% a que descanses, te desconectes y te dejes regalonear.",
    voucher: {
      kicker: "BOLETO OFICIAL · SPA & RELAX",
      title: "VALE POR DÍA DE SPA SOLO PARA TU DISFRUTE",
      description:
        "Un día de spa solo para tu disfrute, con mascarilla facial, relajo, descanso total y cero estrés.",
      stubIcon: "🧖‍♀️",
      code: "SPA #14"
    }
  },
  15: {
    title: "Día 15: Antojo asegurado",
    icon: "🎁",
    specialBadge: {
      styleClass: "mint-card",
      label: "GIFT CARD",
      title: "Vale por comidita del San Camilo",
      subtitle: "Listo para canjear por algo bien rico cuando te dé el antojo 💚"
    },
    message: "Un gustito extra para disfrutar cuando tú quieras.",
    voucher: null
  },
  16: {
    title: "Día 16: Paseo navideño",
    icon: "🎄",
    theme: "christmas",
    image: null,
    message: "✨ Un panorama navideño mágico pensado para disfrutar juntos, recorrer luces y contagiar el espíritu de Navidad 🎅❄️",
    voucher: {
      styleClass: "christmas-ticket",
      kicker: "🎄 BOLETO OFICIAL · EDICIÓN NAVIDEÑA ✨",
      title: "VALE POR PASEO NAVIDEÑO",
      description:
        "Salida especial a recorrer luces navideñas, sacar fotos lindas y disfrutar juntos del ambiente de Navidad.",
      stubIcon: "🎅",
      code: "NAVIDAD #16"
    }
  },
  17: {
    title: "Día 17: Tú eliges el destino",
    icon: "👑",
    image: null,
    message: "Hoy el destino, el restaurante y el plan los decides tú.",
    voucher: {
      styleClass: "vip-dining-ticket",
      kicker: "👑 PASE VIP · GASTRONOMÍA & LIBRE ELECCIÓN",
      title: "TICKET VIP: SALIDA A COMER A ELECCIÓN",
      description:
        "Válido por una salida a comer al restaurante, local o lugar que tú elijas, sin restricciones.",
      stubIcon: "🥂",
      code: "VIP #17"
    }
  },
  18: {
    title: "Día 18: Cena de lujo en casa",
    icon: "🍽️",
    image: null,
    message: "Una noche especial preparada con dedicación para disfrutar una cena de lujo hecha por nosotros.",
    voucher: {
      styleClass: "ultra-vip-ticket",
      kicker: "✦ INVITACIÓN ULTRA VIP · EXPERIENCIA GOURMET ✦",
      title: "CENA DE LUJO PREPARADA EN CASA",
      description:
        "Invitación exclusiva: elegimos un menú espectacular y prepararemos una cena de lujo juntos, con velas, música y todo el ambiente.",
      stubIcon: "🕯️",
      code: "ULTRA VIP #18"
    }
  },
  19: {
    title: "Día 19: Nuestra foto más antigua",
    icon: "💚",
    image: "assets/dia19.jpg",
    message:
      "Sin pensarlo, esta foto hoy en día se convierte en algo súper importante, porque no tenemos más fotos de nosotros chicos y nos conocemos hace muchísimos años. Es increíble ver cómo hemos cambiado físicamente y cómo ha ido cambiando nuestra relación con el tiempo. Desde cuarto básico, cuando nos conocimos, de alguna forma siempre hemos estado cercanos, nos hemos visto y compartido la misma sala, hasta tener esta foto tan antigua y terminar hoy siendo pareja. Me sorprende y me encanta ver cómo durante tantos años hemos estado tan cerca y juntos.",
    voucher: null
  },
  20: {
    title: "Día 20: Día de Princesa",
    icon: "🃏",
    image: null,
    message: "Un comodín especial para que te relajes por completo y dejes todo en mis manos.",
    voucher: {
      styleClass: "wildcard-ticket",
      kicker: "🃏 COMODÍN OFICIAL · DÍA SIN PREOCUPACIONES",
      title: "COMODÍN: DÍA TRANQUILO Y «SÍ A TODO»",
      description:
        "Válido por un día completamente tranquilo sin que tengas que hacer absolutamente nada: yo me encargo de todo y te diré que sí a todo lo que pidas y necesites.",
      stubIcon: "✨",
      code: "COMODÍN #20"
    }
  },
  21: {
    title: "Día 21: ¿Qué preferirías? 🔥",
    icon: "🎯",
    gameType: "wouldYouRather",
    message: "✨ ¡Hora de decidir! Toca o desliza la opción que más te prenda en cada ronda:",
    questions: [
      {
        badge: "💞 CITA IMPROVISADA",
        question: "¿Qué preferirías para una cita improvisada?",
        emojiA: "🎁",
        tagA: "Modo Sorpresa",
        optionA: "Que yo planee todo sin que sepas nada",
        emojiB: "🧭",
        tagB: "Modo Espontáneo",
        optionB: "Decidir juntos en el momento según cómo estemos"
      },
      {
        badge: "🚗 ESCAPADA DE FINDE",
        question: "Para una escapada de fin de semana:",
        emojiA: "🌲",
        tagA: "Modo Relax",
        optionA: "Un lugar tranquilo para desconectar",
        emojiB: "🍔",
        tagB: "Modo Aventura",
        optionB: "Caminar y comer rico en un barrio entretenido"
      },
      {
        badge: "🔋 BATERÍA BAJA",
        question: "Si tienes un día cansado:",
        emojiA: "🧸",
        tagA: "Modo Regaloneo",
        optionA: "Que te lleve algo rico y nos quedemos tranquilos",
        emojiB: "🌙",
        tagB: "Modo Calma",
        optionB: "Que te dé tu espacio y nos veamos luego"
      },
      {
        badge: "🥂 CELEBRACIÓN",
        question: "Para celebrar algo lindo entre los dos:",
        emojiA: "🍽️",
        tagA: "Noche Fuera",
        optionA: "Salir a comer a un lugar que nos guste",
        emojiB: "🕯️",
        tagB: "Noche Íntima",
        optionB: "Un plan más íntimo y relajado en casa"
      }
    ],
    voucher: null
  },
  22: {
    title: "Día 22: Mapa del Tesoro 🗺️",
    icon: "🏴‍☠️",
    theme: "treasure",
    image: null,
    treasureHeader: {
      badge: "🧭 EXPEDICIÓN SECRETA · NIVEL 1",
      coordinates: "33°29′S · MISIÓN EN CASA",
      steps: [
        "1. Abre la puerta de tu dormitorio",
        "2. Acércate a tu clóset",
        "3. Busca bien en el interior… ¡el botín te espera!"
      ]
    },
    message:
      "Hoy activamos el modo exploradora 🧭✨ Hay un tesorito real escondido esperando que lo descubras. Sigue las coordenadas del mapa, abre tu clóset y revisa bien en su interior.",
    voucher: {
      styleClass: "treasure-ticket",
      kicker: "🏴‍☠️ PERGAMINO DEL TESORO · PISTA #01",
      title: "COFRE ESCONDIDO EN TU CLÓSET",
      description:
        "Sigue la pista: revisa al interior de tu clóset y mira con atención en cada rincón hasta dar con tu sorpresa escondida.",
      stubIcon: "🗝️",
      code: "TESORO #22"
    }
  },
  23: {
    title: "Día 23: Antes y ahora",
    icon: "⏳",
    gameType: "timeline",
    phases: [
      {
        id: "antes",
        label: "Antes",
        images: [
          "assets/dia23(1)antes.jpg",
          "assets/dia23(2)antes.jpg",
          "assets/dia23(3)antes.jpg"
        ],
        text:
          "Esto éramos nosotros antes de conocernos y en nuestra primera foto, en nuestra foto más antigua. Tan pequeños y tan inocentes, sin imaginar hasta dónde llegaríamos el día de hoy. Ni ese niño de esa foto ni esa niñita con lentes se imaginarían todo lo que vendría ni que terminaríamos juntos. Esa primera foto nunca se pensó creyendo que hoy día estaríamos en pareja, ni siquiera estaba planificada una Aylin. Es increíble ver cómo han cambiado las cosas hasta ahora y pensar que estos fueron nuestros inicios cuando pequeños, desde nuestra foto más antigua hasta dónde estamos hoy."
      },
      {
        id: "proceso",
        label: "El proceso",
        images: [
          "assets/dia23(4)proceso.jpg",
          "assets/dia23(5)proceso.jpg"
        ],
        text:
          "En estas fotos ya éramos amigos y teníamos una amistad muy bonita, donde nos conversábamos todo. Esa foto con los otros chiquillos fue como nuestro primer paseo juntos, y luego irnos a ese carrete en la casa de la mía todo como amigos, sin imaginar que el día de mañana íbamos a ser pareja. Me encanta ver esa foto con esas caras locas disfrutando tanto; agradezco mucho haber tenido esa amistad contigo y seguir siendo amigos, porque quizás si nunca hubiéramos sido los amigos que fuimos y por la razón en que nos conocimos, no hubiéramos llegado hasta donde estamos hoy. Atesoro mucho estos recuerdos de esta salida y estas fotos, que son pocas, pero me llevan directo a ese momento en que éramos solo amigos, y agradezco que esa cercanía no se haya perdido hasta el día de hoy."
      },
      {
        id: "ahora",
        label: "Ahora",
        images: [
          "assets/dia23(6)ahora.jpg",
          "assets/dia23(7)ahora.jpg",
          "assets/dia23(8)ahora.jpg"
        ],
        text:
          "Qué increíble cómo ahora estamos en esto: en esa primera foto luego de nuestro primer beso y de pasar nuestra primera noche juntos, luego todo ese conjunto de fotos con el que te pedí pololeo donde me dijiste que sí, y ahora estar aquí comiendo juntos en esa última foto, disfrutando, compartiendo y comprando regalos de Navidad para nuestra hija. Es increíble cómo hemos llegado hasta aquí y, revisando todas estas fotos, me quedo asombrado de cómo partimos en esa primera foto con filtro de perro hasta dónde estamos hoy. ¿Cuántos años han pasado? Quién diría que íbamos a llegar acá. Han pasado tantas personas en nuestras vidas, tantos amigos y tantos grupos, y nosotros seguimos acá, juntos desde chiquititos. Han pasado miles de personas y los únicos que nos hemos quedado juntos somos tú y yo, y me encanta que así sea porque eres la mujer que quiero para mi vida. Ojalá este ahora también siga siendo así en un futuro, donde seamos felices tú y yo, tan feliz como me haces ahora."
      }
    ],
    voucher: null
  },
  24: {
    title: "Día 24: Feliz Navidad, mi amor 💘",
    icon: "🎄",
    romantic: true,
    theme: "romantic-finale",
    image: "assets/dia24.svg",
    message:
      "Este es un proyecto que llevo preparando hace un rato. Aún está en fase de prototipo, pero no quería dejarte sin nada el día de hoy y quiero mostrarte lo que he estado armando para ti.\n\nLo hice con muchísimo amor, porque sé que te encantan este tipo de juegos y quería que tuvieras algo lindo para divertirte jugando en tu tablet o en tu celular. Al tocar el botón de abajo se abre el juego en la web ✨",
    linkUrl: "https://vice4347.github.io/Little-Us/",
    linkLabel: "Jugar Little Us 💘",
    voucher: null
  }
};