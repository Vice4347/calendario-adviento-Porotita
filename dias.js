// ============================================================
// ARCHIVO DE CONTENIDO DEL CALENDARIO DE ADVIENTO (ANDÉN 9 ¾)
// Personaliza nombres, textos y días aquí sin tocar lo demás.
// ============================================================

const CALENDAR_CONFIG = {
  year: 2026,
  month: 11, // 11 = Diciembre en JavaScript
  totalDays: 24,
  recipientName: "Francisca",
  signOff: "Con cariño, tu Potito favorito",
  introText:
    "Este diciembre, cada día tienes un pequeño hechizo y una sorpresa hasta Navidad. Abre una puerta por día… sin usar Giratiempos.",
  gateKicker: "KING'S CROSS · DICIEMBRE 2026",
  gateHeadline: "Un boleto mágico\nte espera al otro lado",
  skipWelcomeGate: false // Pon en true si quieres ir directo al tablero sin pasar por el andén
};

const DAYS_CONTENT = {
  1: {
    title: "Día 1: Llegamos a Hogwarts 🐍",
    icon: "🐍",
    image: "assets/dia1.jpg",
    message:
      "Hoy empieza diciembre y quise traerte desde el Andén 9 ¾ hasta este rincón de Slytherin para acompañarte cada día hasta Navidad.\n\nQué lindo empezar este mes contigo ✨",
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
    title: "Día 3: Una anécdota nuestra",
    icon: "🕯️",
    image: null,
    message: "Sorpresa en preparación... vuelve el 3 de diciembre ✨",
    voucher: null
  }
};
