const STUDIOS = {
  est1: {
    code: 'SET 01 · GRAN FORMATO',
    title: 'Estudio 1 — 166 m²',
    desc: 'Set principal con sinfín blanco de 8 × 4,5 m, altura de 4,7 m y acceso vehicular directo para 1 auto. Equipado con cortinas blackout, camarín con espejo Hollywood, baño accesible y climatización de 15.000 W.',
    img: 'assets/studio-01.jpg',
    specs: [
      ['Superficie', '166 m² totales'],
      ['Sinfín / Altura', '8 × 4,5 m · 4,7 m alto'],
      ['Energía', 'Trifásica · 18 tomas'],
      ['Diferencial', 'Acceso vehicular directo']
    ]
  },
  est2: {
    code: 'SET 02 · FABRIL & MODERNO',
    title: 'Estudio 2 — 130 m²',
    desc: 'Dos estéticas en un mismo set: 60 m² de sector fabril con ladrillo visto y piso rústico, más sector moderno con hormigón alisado, pared blanca y patio de 1 × 3 m con luz natural y lonas blackout.',
    img: 'assets/studio-02.jpg',
    specs: [
      ['Superficie', '130 m² (60 m² fabril)'],
      ['Altura / Patio', '4,5 m alto · Patio 1 × 3 m'],
      ['Energía', 'Trifásica · 14 tomas · 2 A/C'],
      ['Comodidades', '3 WC + accesible + frigobar']
    ]
  },
  est3: {
    code: 'SET 03 · LUZ NATURAL',
    title: 'Estudio 3 — 36 m²',
    desc: 'Estudio ágil para retratos, e-commerce y lookbooks. Sinfín de 3,3 × 3,5 m, altura de 2,8 m, grandes ventanales con luz natural, camarín con espejo Hollywood y baño independiente.',
    img: 'assets/studio-03.jpg',
    specs: [
      ['Superficie', '36 m² funcionales'],
      ['Sinfín / Altura', '3,3 × 3,5 m · 2,8 m alto'],
      ['Energía', '10 tomas + A/C'],
      ['Iluminación', 'Ventanales luz natural']
    ]
  }
};

const deckEl = document.getElementById('studioDeck');
function renderStudio(key) {
  const s = STUDIOS[key];
  document.querySelectorAll('.studio-btn').forEach(b => b.classList.toggle('active', b.dataset.studio === key));
  deckEl.innerHTML = `
    <img src="${s.img}" alt="${s.title}" />
    <div class="studio-info">
      <span class="kicker" style="margin:0;">${s.code}</span>
      <h3>${s.title}</h3>
      <p style="color:var(--muted);margin:0;">${s.desc}</p>
      <div class="blueprint-grid">
        ${s.specs.map(([k, v]) => `<div class="bp-box"><small>${k}</small><strong>${v}</strong></div>`).join('')}
      </div>
      <div>
        <a class="btn btn-prism" href="https://api.whatsapp.com/send/?phone=5491125881399&text=${encodeURIComponent('Hola Fractal! Quiero consultar tarifas y disponibilidad para ' + s.title)}" target="_blank" rel="noopener">Cotizar ${s.title}</a>
      </div>
    </div>
  `;
}

if (deckEl) {
  renderStudio('est1');
  document.querySelectorAll('.studio-btn').forEach(btn => {
    btn.addEventListener('click', () => renderStudio(btn.dataset.studio));
  });
}

const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = document.getElementById('fNombre').value.trim();
    const estudio = document.getElementById('fEstudio').value;
    const jornada = document.getElementById('fJornada').value;
    const fecha = document.getElementById('fFecha').value.trim();
    const msg = `Hola Fractal! Soy ${nombre || 'un productor'}.\n- Set: ${estudio}\n- Jornada: ${jornada}\n- Fecha / notas: ${fecha || 'A coordinar'}`;
    window.open(`https://api.whatsapp.com/send/?phone=5491125881399&text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}
