const form = document.querySelector('.booking-form');
const result = document.querySelector('.form-result');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const service = new FormData(form).get('service');
  result.textContent = `Демо: «${service}» выбрана. В рабочей версии здесь откроются доступные слоты.`;
});
