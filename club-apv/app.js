const DISCIPLINES = [
  { cat: 'grupales', catLabel: 'Deportes Grupales', name: 'Básquet', desc: 'Categorías formativas, juveniles y mayores en nuestras canchas cubiertas.' },
  { cat: 'grupales', catLabel: 'Deportes Grupales', name: 'Cestoball', desc: 'Disciplina histórica en la que APV es club pionero en el país.' },
  { cat: 'grupales', catLabel: 'Deportes Grupales', name: 'Futsal, Vóley y Newcom', desc: 'Práctica recreativa y federada para jóvenes y adultos.' },
  { cat: 'acuatico', catLabel: 'Desarrollo Acuático', name: 'Natación y Escuelita', desc: 'Matronatación, escuelita (2 a 12 años), pre-equipo, juveniles, adultos y Masters.' },
  { cat: 'acuatico', catLabel: 'Desarrollo Acuático', name: 'Acuagym & Nado Continuo', desc: 'Entrenamiento aeróbico de bajo impacto en 3 piletas climatizadas.' },
  { cat: 'individuales', catLabel: 'Deportes Individuales', name: 'Trampolín y Patín', desc: 'Destreza acrobática, coordinación y técnica sobre ruedas.' },
  { cat: 'individuales', catLabel: 'Deportes Individuales', name: 'Tenis de Mesa, Tela y Pilates', desc: 'Propuestas individuales y en salón para fuerza, equilibrio y postura.' },
  { cat: 'contacto', catLabel: 'Deportes de Contacto', name: 'Artes Marciales & Box', desc: 'Karate, Taekwondo, Hapkido, Tang So Do, Boxeo, MMA, K1 y Kickboxing.' }
];

const discGrid = document.getElementById('discGrid');
function renderDisciplines(filter = 'all') {
  const list = filter === 'all' ? DISCIPLINES : DISCIPLINES.filter(d => d.cat === filter);
  discGrid.innerHTML = list.map(d => `
    <article class="disc-card">
      <div>
        <span class="disc-cat">${d.catLabel}</span>
        <h3 style="margin-top:0.7rem;">${d.name}</h3>
        <p style="margin-top:0.45rem;">${d.desc}</p>
      </div>
      <a class="srv-link" href="https://wa.me/+5491162627147?text=${encodeURIComponent('Hola APV! Quiero consultar por ' + d.name)}" target="_blank" rel="noopener">Consultar horarios →</a>
    </article>
  `).join('');
}

if (discGrid) {
  renderDisciplines('all');
  document.querySelectorAll('.disc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.disc-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDisciplines(btn.dataset.cat);
    });
  });
}

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}
