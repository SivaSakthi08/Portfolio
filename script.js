const menuButton = document.querySelector('.menu');
const nav = document.querySelector('nav');
menuButton?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
// Replace this with your professional email address.
const professionalEmail = 'your.email@example.com';
document.getElementById('email').href = `mailto:${professionalEmail}`;
