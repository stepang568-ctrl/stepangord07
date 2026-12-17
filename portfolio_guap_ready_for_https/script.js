const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  status.className = 'form-hint';
  if (!name || !email || !message) {
    status.textContent = 'Пожалуйста, заполните все поля.';
    status.classList.add('error'); return;
  }
  if (!emailPattern.test(email)) {
    status.textContent = 'Введите корректный Email с символом @ и доменом.';
    status.classList.add('error'); form.elements.email.focus(); return;
  }
  const recipient = 'stepangordienko050@gmail.com';
  if (!recipient) {
    status.textContent = 'Не удалось определить адрес получателя. Проверьте настройки сайта.';
    status.classList.add('success'); return;
  }
  const subject = encodeURIComponent('Сообщение с сайта-портфолио');
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);
  status.textContent = 'Открываем почтовую программу…';
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
