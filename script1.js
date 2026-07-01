const openBtn = document.getElementById('openContactModal');
const closeBtn = document.getElementById('closeContactModal');
const modal = document.getElementById('contactModal');

// Desencadenadores de Evento para el Modal
openBtn.addEventListener('click', () => modal.classList.add('active'));
closeBtn.addEventListener('click', () => modal.classList.remove('active'));

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('active');
  }
});