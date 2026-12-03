const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

const filterButtons = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');

    serviceCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'todos' || filter === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value;
  const servicio = document.getElementById('servicio').value;

  formMessage.textContent = `Gracias ${nombre}, tu solicitud para "${servicio}" fue registrada. Nos comunicaremos contigo pronto.`;
  bookingForm.reset();
});
