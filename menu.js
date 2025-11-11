const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
const overlay = document.getElementById('overlay');
function openMenu() {
  menu.classList.add('open');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden'; 
}
function closeMenu() {
  menu.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = ''; 
}
menuToggle.addEventListener('click', openMenu);
overlay.addEventListener('click', closeMenu); 