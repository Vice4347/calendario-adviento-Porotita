// ============================================================
// ARCHIVO DE CONTENIDO DEL CALENDARIO DE ADVIENTO
// Edita solo este archivo cada día para agregar nuevas sorpresas.
// No borra ni reinicia las puertas que ella ya haya abierto.
// ============================================================

const CALENDAR_CONFIG = {
  year: 2026,
  month: 11, // 11 = Diciembre en JavaScript (Enero es 0)
  totalDays: 24
};

const DAYS_CONTENT = {
  1: {
    title: "Día 1: Empezamos ✨",
    icon: "🎄",
    image: "assets/dia1.jpg", // Pon aquí tu foto favorita juntos en la carpeta assets/
    message:
      "Hoy empieza diciembre y quise armarte este pequeño rincón para acompañarte cada día hasta Navidad.\n\nQué lindo empezar este mes contigo ❤️",
    voucher: null
  },
  2: {
    title: "Día 2: Comodín absoluto 🎟️",
    icon: "✨",
    image: null,
    message:
      "Para el segundo día no quería darte algo para mirar, sino algo que puedas usar cuando tú quieras.",
    voucher: {
      title: "VALE POR UN «SÍ A LO QUE PIDAS»",
      description:
        "Válido por un deseo, antojo, panorama o capricho sin peros ni excusas. Tú mandas, yo cumplo."
    }
  },
  3: {
    title: "Día 3: Una anécdota nuestra",
    icon: "💫",
    image: null,
    message: "Sorpresa en preparación... vuelve el 3 de diciembre ✨",
    voucher: null
  }
};
