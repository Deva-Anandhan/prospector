// Shared: sticky-nav border on scroll.
addEventListener('scroll', () => {
  const n = document.getElementById('nav');
  if (n) n.classList.toggle('scrolled', scrollY > 8);
}, { passive: true });
