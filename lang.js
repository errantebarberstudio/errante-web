let currentLang = 'es';
const dict = {
  es: {
    nav: ['Servicios', 'Catálogo', 'Club VIP', 'Ubicación'],
    drawer: ['Servicios & Tarifas', 'Catálogo de Cortes', 'Tarjeta de Lealtad VIP', 'Ubicación & Horarios'],
    heroH1: 'Supremacía en los detalles.',
    heroSub: 'Un espacio dedicado a la precisión, la estética limpia y el cuidado personal en el corazón de Acapulco.',
    waBtn: 'Agendar por WhatsApp',
    srvEye: 'MENÚ', srvH2: 'Servicios & Tarifas',
    srvTitles: ['Corte Básico', 'Corte Fade', 'Corte Tijera', 'Corte Niño', 'Barba', 'Ceja'],
    srvDescs: [
      'Corte clásico limpio con acabado a máquina y navaja.',
      'Desvanecido de alta precisión adaptado a la estructura de tu cráneo.',
      'Texturizado, caída natural y volumen trabajado completamente a tijera.',
      'Atención paciente y detalle limpio para los más jóvenes.',
      'Perfilado, rebaje y definición a navaja.',
      'Limpieza y simetría natural respetando tu expresión.'
    ],
    book: 'Reservar →',
    catEye: 'ARCHIVO VISUAL 2026', catH2: 'Catálogo de Cortes',
    catSub: 'Desliza hacia los lados para explorar los 24 estilos en vista 360°.',
    catBtn: 'Pedir este corte →',
    vipEye: 'CLUB ERRANTE VIP', vipH2: 'Tarjeta de Lealtad Digital',
    vipSub: 'Regístrate gratis, acumula 5 cortes en tu teléfono y obtén beneficios exclusivos en Errante Barber Studio sin instalar aplicaciones.',
    vipBtn: 'Obtener mi Tarjeta VIP',
    locEye: 'VISÍTANOS', locH2: 'Ubicación & Horarios',
    locH4: ['DIRECCIÓN', 'HORARIO', 'TELÉFONO', 'SÍGUENOS EN REDES', 'TU OPINIÓN IMPORTA'],
    mapsLink: 'Abrir en Google Maps →',
    hours: 'Lunes a Sábado: 9:00 a.m. – 7:00 p.m.<br>Domingo: 11:00 a.m. – 6:00 p.m.',
    reviewTxt: '¿Ya nos visitaste? Ayúdanos a seguir mejorando dejando tu calificación en Google.',
    reviewBtn: 'Calificarnos en Google Maps ★',
    footSub: 'Supremacía en los detalles — Acapulco, Gro.'
  },
  en: {
    nav: ['Services', 'Catalog', 'VIP Club', 'Location'],
    drawer: ['Services & Rates', 'Haircut Catalog', 'VIP Loyalty Card', 'Location & Hours'],
    heroH1: 'Supremacy in the details.',
    heroSub: 'A space dedicated to precision, clean aesthetics, and personal grooming in the heart of Acapulco.',
    waBtn: 'Book via WhatsApp',
    srvEye: 'MENU', srvH2: 'Services & Rates',
    srvTitles: ['Basic Cut', 'Fade Cut', 'Scissor Cut', 'Kids Cut', 'Beard Trim', 'Eyebrows'],
    srvDescs: [
      'Clean classic haircut finished with clippers and straight razor.',
      'High-precision fade tailored to your head structure.',
      'Texturized, natural flow and volume crafted entirely with scissors.',
      'Patient care and clean detail for the younger ones.',
      'Shaping, trimming, and straight razor definition.',
      'Clean grooming and natural symmetry respecting your expression.'
    ],
    book: 'Book →',
    catEye: '2026 VISUAL ARCHIVE', catH2: 'Haircut Catalog',
    catSub: 'Swipe sideways to explore all 24 styles in 360° view.',
    catBtn: 'Request this cut →',
    vipEye: 'ERRANTE VIP CLUB', vipH2: 'Digital Loyalty Card',
    vipSub: 'Sign up for free, collect 5 haircuts on your phone, and unlock exclusive perks at Errante Barber Studio without installing apps.',
    vipBtn: 'Get my VIP Card',
    locEye: 'VISIT US', locH2: 'Location & Hours',
    locH4: ['ADDRESS', 'HOURS', 'PHONE', 'FOLLOW US', 'YOUR FEEDBACK MATTERS'],
    mapsLink: 'Open in Google Maps →',
    hours: 'Monday to Saturday: 9:00 a.m. – 7:00 p.m.<br>Sunday: 11:00 a.m. – 6:00 p.m.',
    reviewTxt: 'Already visited us? Help us keep improving by leaving your rating on Google.',
    reviewBtn: 'Rate us on Google Maps ★',
    footSub: 'Supremacy in the details — Acapulco, Gro.'
  }
};

function applyLang(lang) {
  currentLang = lang;
  const t = dict[lang];
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('.nav-links a').forEach((a, i) => { if (t.nav[i]) a.textContent = t.nav[i]; });
  document.querySelectorAll('.drawer-links a').forEach((a, i) => { if (t.drawer[i]) a.textContent = t.drawer[i]; });
  document.querySelector('.hero-yonobi:not(.loyalty-hero) h1').textContent = t.heroH1;
  document.querySelector('.hero-yonobi:not(.loyalty-hero) .hero-yonobi-sub').textContent = t.heroSub;
  document.querySelectorAll('.hero-yonobi:not(.loyalty-hero) .btn-yonobi, .drawer-foot .btn-yonobi').forEach(b => b.textContent = t.waBtn);
  document.querySelector('#servicios .eyebrow').textContent = t.srvEye;
  document.querySelector('#servicios h2').textContent = t.srvH2;
  document.querySelectorAll('#servicios .menu-item').forEach((item, i) => {
    item.querySelector('h3').textContent = t.srvTitles[i];
    item.querySelector('p').textContent = t.srvDescs[i];
    item.querySelector('.link-subtle').textContent = t.book;
  });
  document.querySelector('#catalogo .eyebrow').textContent = t.catEye;
  document.querySelector('#catalogo h2').textContent = t.catH2;
  document.querySelector('#catalogo .subtitle').textContent = t.catSub;
  document.getElementById('pdf-wa-btn').textContent = t.catBtn;
  document.querySelector('#lealtad .eyebrow').textContent = t.vipEye;
  document.querySelector('#lealtad h1').textContent = t.vipH2;
  document.querySelector('#lealtad .hero-yonobi-sub').textContent = t.vipSub;
  document.querySelector('#lealtad .btn-yonobi').textContent = t.vipBtn;
  document.querySelector('#ubicacion .eyebrow').textContent = t.locEye;
  document.querySelector('#ubicacion h2').textContent = t.locH2;
  document.querySelectorAll('#ubicacion .info-block h4').forEach((h, i) => { if (t.locH4[i]) h.textContent = t.locH4[i]; });
  const blocks = document.querySelectorAll('#ubicacion .info-block');
  blocks[0].querySelector('.link-subtle').textContent = t.mapsLink;
  blocks[1].querySelector('p').innerHTML = t.hours;
  blocks[4].querySelector('p').textContent = t.reviewTxt;
  blocks[4].querySelector('a').textContent = t.reviewBtn;
  document.querySelector('.footer .small').textContent = t.footSub;
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.onclick = () => applyLang(btn.dataset.lang);
});
