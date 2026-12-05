const CLASSES = [
  {
    id: 'hatha',
    label: 'Hatha Dinámico',
    subtitle: 'Alineación Iyengar + Fluidez Vinyasa · 1h 15m',
    desc: 'Una práctica equilibrada que une la precisión postural del método Iyengar con transiciones dinámicas estilo vinyasa. Utilizamos columpio, kuruntas y bloques, cerrando siempre con relajación guiada.',
    points: ['Duración: 1 hora 15 minutos', 'Alineación y flujo consciente', 'Uso de kuruntas y bloques', 'Para todos los niveles'],
    img: 'assets/hero-yoga.jpg'
  },
  {
    id: 'elementos',
    label: 'Yoga con Elementos',
    subtitle: 'Conciencia Corporal · Método Iyengar',
    desc: 'Trabajamos con bolsters, cintos, bloques, mantas, sillas y pared para adaptar cada postura a tu anatomía, ganar fuerza, flexibilidad y aliviar tensiones posturales.',
    points: ['Bolsters, cintos y bloques', 'Sillas, mantas y pared', 'Adaptado a cada cuerpo', 'Sin experiencia previa'],
    img: 'assets/yoga-elementos.jpg'
  },
  {
    id: 'suave',
    label: 'Yoga Suave',
    subtitle: 'Movilidad Articular & Calma',
    desc: 'Encuentros de ritmo pausado centrados en lubricar articulaciones, ampliar la respiración y favorecer el descanso profundo mediante relajación restaurativa.',
    points: ['Movilidad articular gentil', 'Relajación restaurativa', 'Ideal principiantes', 'Reducción de estrés'],
    img: 'assets/hero-yoga.jpg'
  },
  {
    id: 'prenatal',
    label: 'Yoga Prenatal',
    subtitle: 'Embarazo Consciente & Preparación al Parto',
    desc: 'Acompañamiento integral en cada trimestre integrando posturas adaptadas, eutonía, movimiento expresivo, ayurveda, esferodinamia y automasaje.',
    points: ['Eutonía y esferodinamia', 'Vínculo con tu bebé', 'Alivio lumbar y pélvico', 'Preparación corporal al parto'],
    img: 'assets/yoga-elementos.jpg'
  },
  {
    id: 'individual',
    label: 'Clases Individuales',
    subtitle: 'En estudio o a domicilio',
    desc: 'Sesiones 1 a 1 diseñadas a medida de tus objetivos, disponibilidad horaria y necesidades físicas, con posibilidad de integrar Yoga Nidra o masaje tailandés.',
    points: ['A domicilio o en estudio', 'Horarios a convenir', 'Seguimiento personalizado', 'Restaurativo y Yoga Nidra'],
    img: 'assets/antonella-real.jpg'
  }
];

const SCHEDULES = [
  { day: 'Lunes', time: '20:30 hs', name: 'Hatha Yoga', sede: 'Panambí Yoga', addr: 'Nazarre 5531, Villa Real' },
  { day: 'Martes', time: '14:00 hs', name: 'Yoga con Elementos', sede: 'Espacio KINE+', addr: 'Baigorria 5207, Villa Devoto' },
  { day: 'Viernes', time: '11:00 hs', name: 'Yoga Suave', sede: 'Espacio KINE+', addr: 'Baigorria 5207, Villa Devoto' },
  { day: 'Viernes', time: '15:00 hs', name: 'Yoga con Elementos', sede: 'Espacio KINE+', addr: 'Baigorria 5207, Villa Devoto' },
  { day: 'Sábado', time: '10:00 hs', name: 'Hatha Yoga', sede: 'Panambí Yoga', addr: 'Nazarre 5531, Villa Real' }
];

const pillsWrap = document.getElementById('modPills');
const showcaseWrap = document.getElementById('modShowcase');

function renderClass(id) {
  const c = CLASSES.find(x => x.id === id) || CLASSES[0];
  document.querySelectorAll('.mod-btn').forEach(b => b.classList.toggle('active', b.dataset.id === c.id));
  showcaseWrap.innerHTML = `
    <div>
      <span class="eyebrow" style="margin-bottom:0.5rem;">${c.subtitle}</span>
      <h3 style="font-size:2.1rem;margin-bottom:0.75rem;">${c.label}</h3>
      <p style="color:var(--muted);margin:0;">${c.desc}</p>
      <ul class="mod-specs">${c.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <a class="btn btn-terracotta" href="https://wa.me/5491141459885?text=${encodeURIComponent('Hola Anto! Quiero consultar por ' + c.label)}" target="_blank" rel="noopener">Consultar por ${c.label}</a>
    </div>
    <img src="${c.img}" alt="${c.label}" style="border-radius:16px;width:100%;aspect-ratio:4/3;object-fit:cover;" />
  `;
}

if (pillsWrap && showcaseWrap) {
  pillsWrap.innerHTML = CLASSES.map((c, i) => `
    <button type="button" class="mod-btn ${i === 0 ? 'active' : ''}" data-id="${c.id}">${c.label}</button>
  `).join('');
  pillsWrap.addEventListener('click', e => {
    const b = e.target.closest('.mod-btn');
    if (b) renderClass(b.dataset.id);
  });
  renderClass('hatha');
}

const timetableEl = document.getElementById('timetable');
function renderSchedule(filter = 'all') {
  const list = filter === 'all' ? SCHEDULES : SCHEDULES.filter(s => s.sede === filter);
  timetableEl.innerHTML = list.map(s => `
    <article class="class-row">
      <div>
        <div class="class-time">${s.day} · ${s.time}</div>
        <h3 style="font-size:1.55rem;margin-top:0.2rem;">${s.name}</h3>
        <span class="class-sede">${s.sede} · ${s.addr}</span>
      </div>
      <a class="btn btn-outline" href="https://wa.me/5491141459885?text=${encodeURIComponent(`Hola Anto! Quiero consultar cupo para ${s.name} (${s.day} ${s.time} en ${s.sede}).`)}" target="_blank" rel="noopener">Reservar</a>
    </article>
  `).join('');
}

if (timetableEl) {
  renderSchedule('all');
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSchedule(btn.dataset.filter);
    });
  });
}

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}
