// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navMenu = document.getElementById('nav-menu');
if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

// Photo lightbox
const lightbox = document.querySelector('dialog.lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  document.querySelectorAll('.gallery button[data-full]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const thumb = btn.querySelector('img');
      lbImg.src = btn.dataset.full;
      lbImg.alt = thumb ? thumb.alt : '';
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}
