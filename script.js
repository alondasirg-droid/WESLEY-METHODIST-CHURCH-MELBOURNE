// Mobile menu toggle
const btn = document.querySelector('[data-navbtn]');
const nav = document.querySelector('[data-navlinks]');
if (btn && nav){
  btn.addEventListener('click', () => nav.classList.toggle('show'));
}

// Simple helper: set active link based on current page
const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
document.querySelectorAll('[data-navlinks] a').forEach(a=>{
  const href = (a.getAttribute('href') || '').toLowerCase();
  if (href === path) a.style.background = 'rgba(255,255,255,.08)';
});
