// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Accordions
document.querySelectorAll('.acc-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.acc-item');
    item.classList.toggle('open');
  });
});

// Inscripcion page: read ?nivel= and switch tabs
const params = new URLSearchParams(window.location.search);
const nivelParam = params.get('nivel');
const selectNivel = document.getElementById('eNivel');
if (selectNivel && nivelParam) {
  const map = { inicial: 'Nivel Inicial', primario: 'Nivel Primario', secundario: 'Nivel Secundario' };
  if (map[nivelParam]) selectNivel.value = map[nivelParam];
}

// Form tabs (Inscripción / Constancias / Contacto)
const formTabs = document.querySelectorAll('.form-tab');
const formPanels = document.querySelectorAll('[data-tab-panel]');
if (formTabs.length) {
  formTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      formTabs.forEach((t) => t.classList.toggle('active', t === tab));
      formPanels.forEach((p) => {
        p.style.display = p.dataset.tabPanel === target ? 'block' : 'none';
      });
    });
  });

  const tipoParam = params.get('tramite');
  if (tipoParam) {
    const match = document.querySelector(`.form-tab[data-tab="${tipoParam}"]`);
    if (match) match.click();
  }
}

// Enrollment Form submission
const enrollForm = document.getElementById('enrollForm');
if (enrollForm) {
  enrollForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nivel = document.getElementById('eNivel').value;
    const grado = document.getElementById('eGrado').value;
    const apellido = document.getElementById('eApellido').value.trim();
    const nombre = document.getElementById('eNombre').value.trim();
    const dni = document.getElementById('eDni').value.trim();
    const nacimiento = document.getElementById('eNacimiento').value;
    const procedencia = document.getElementById('eProcedencia').value.trim() || 'No aplica';
    const tutor = document.getElementById('eTutor').value.trim();
    const parentesco = document.getElementById('eParentesco').value;
    const email = document.getElementById('eEmail').value.trim();
    const tel = document.getElementById('eTel').value.trim();
    const domicilio = document.getElementById('eDomicilio').value.trim();
    const obs = document.getElementById('eObs').value.trim() || 'Sin observaciones';

    const destEmails = {
      'Nivel Inicial': 'secretariainicial@ecpa.edu.ar',
      'Nivel Primario': 'secretariaprimaria@ecpa.edu.ar',
      'Nivel Secundario': 'secretariasecundario@ecpa.edu.ar'
    };
    const dest = destEmails[nivel] || 'infoecpa@ecpa.edu.ar';
    const codigo = 'ECPA-2026-' + Math.floor(10000 + Math.random() * 90000);

    const summary =
      `SOLICITUD DE INGRESO 2026 (${codigo})\n` +
      `Nivel: ${nivel} - Año/Sala: ${grado}\n` +
      `Aspirante: ${apellido}, ${nombre} (DNI ${dni}, Nac: ${nacimiento})\n` +
      `Escuela de procedencia: ${procedencia}\n` +
      `Responsable: ${tutor} (${parentesco})\n` +
      `Contacto: ${email} / ${tel}\n` +
      `Domicilio: ${domicilio}\n` +
      `Observaciones: ${obs}`;

    const out = document.getElementById('enrollResult');
    document.getElementById('enrollCode').textContent = codigo;
    document.getElementById('enrollDest').textContent = dest;
    document.getElementById('enrollMailto').href =
      `mailto:${dest}?subject=${encodeURIComponent(`Solicitud de Ingreso 2026 - ${apellido}, ${nombre} (${nivel})`)}&body=${encodeURIComponent(summary)}`;
    document.getElementById('enrollSummary').textContent = summary;
    out.classList.add('show');
    out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// Certificate / Contact simple handler
document.querySelectorAll('.js-simple-form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const targetId = form.dataset.result;
    const box = document.getElementById(targetId);
    if (box) box.classList.add('show');
  });
});
