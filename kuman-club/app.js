const SEDES = {
  benito: {
    badge: 'Sede Original · Aire Libre',
    title: 'Benito Juárez 2654, Montecastro',
    desc: 'Nuestro complejo fundacional cuenta con 4 canchas descubiertas de blíndex full panorámico y césped sintético de 1350 g, más quincho equipado para 20 personas.',
    img: 'assets/kuman-canchas.jpg',
    specs: ['4 canchas descubiertas', 'Blíndex full panorámico', 'Césped sintético 1350 g', 'Quincho con parrilla, pool y metegol'],
    wa: 'https://wa.me/5491154782654?text=Hola%20Kuman!%20Quiero%20reservar%20en%20Benito%20Ju%C3%A1rez%202654.'
  },
  santotome: {
    badge: 'Sede Indoor · A 150 metros',
    title: 'Santo Tomé 4769 / 4771, Montecastro',
    desc: 'Inaugurada en mayo de 2023 para que la lluvia no suspenda ningún partido: 7 canchas cubiertas de primer nivel con estacionamiento propio para autos y bicis.',
    img: 'assets/kuman-inicio.jpg',
    specs: ['7 canchas cubiertas', 'A 150 m de la sede principal', 'Iluminación LED profesional', 'Estacionamiento autos y bicicletas'],
    wa: 'https://wa.me/5491154782654?text=Hola%20Kuman!%20Quiero%20reservar%20cancha%20cubierta%20en%20Santo%20Tom%C3%A9.'
  }
};

const sedeContainer = document.getElementById('sedeContainer');
function renderSede(key) {
  const s = SEDES[key];
  document.querySelectorAll('.sede-btn').forEach(b => b.classList.toggle('active', b.dataset.sede === key));
  sedeContainer.innerHTML = `
    <img class="sede-img" src="${s.img}" alt="${s.title}" />
    <div class="sede-body">
      <span class="kicker" style="margin:0;">${s.badge}</span>
      <h3>${s.title}</h3>
      <p style="color:var(--muted);margin:0;">${s.desc}</p>
      <ul class="spec-list">${s.specs.map(item => `<li>${item}</li>`).join('')}</ul>
      <div><a class="btn btn-magenta" href="${s.wa}" target="_blank" rel="noopener">Reservar en esta sede</a></div>
    </div>
  `;
}

if (sedeContainer) {
  renderSede('benito');
  document.querySelectorAll('.sede-btn').forEach(btn => {
    btn.addEventListener('click', () => renderSede(btn.dataset.sede));
  });
}

document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => btn.closest('.faq-item').classList.toggle('open'));
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

const matchForm = document.getElementById('matchForm');
if (matchForm) {
  matchForm.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = document.getElementById('mNombre').value.trim();
    const nivel = document.getElementById('mNivel').value;
    const sede = document.getElementById('mSede').value;
    const horario = document.getElementById('mHorario').value.trim();
    const msg = `Hola Kuman! Soy ${nombre || 'un jugador'}. Quiero sumarme al Armado de Partidos.\n- Nivel: ${nivel}\n- Sede: ${sede}\n- Horarios: ${horario || 'A coordinar'}`;
    window.open(`https://wa.me/5491154782654?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}
