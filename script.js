// Año dinámico en el footer
document.getElementById('anio').textContent = new Date().getFullYear();

// Filtro del catálogo por categoría
const botones = document.querySelectorAll('.filtro');
const autos = document.querySelectorAll('#catalogo .card');

botones.forEach((boton) => {
  boton.addEventListener('click', () => {
    botones.forEach((b) => b.classList.remove('activo'));
    boton.classList.add('activo');

    const cat = boton.dataset.cat;
    autos.forEach((auto) => {
      const visible = cat === 'todos' || auto.dataset.cat === cat;
      auto.classList.toggle('oculta', !visible);
    });
  });
});

// Formulario (demostración).
// Para recibir solicitudes reales, conéctalo a Formspree o a tu propio backend.
const form = document.getElementById('form-contacto');
const estado = document.getElementById('estado');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  estado.textContent = '¡Solicitud enviada! Te contactaremos pronto.';
  form.reset();
});