function toggleMenu() {
  const button = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#site-nav');
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open', !expanded);
}
function toggleAnswer(button) {
  const answer = document.getElementById(button.getAttribute('aria-controls'));
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  answer.hidden = expanded;
  button.querySelector('span').textContent = expanded ? '+' : '−';
}
document.querySelector('#menu-toggle').addEventListener('click', toggleMenu);
document.querySelectorAll('.faq-toggle').forEach(button => {
  button.addEventListener('click', () => toggleAnswer(button));
});
const form = document.querySelector('#volunteer-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#form-status').textContent = 'Demo complete. No information was sent or stored.';
  form.reset();
});
