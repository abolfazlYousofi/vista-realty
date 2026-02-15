// Initialize AOS (Animate on Scroll)
AOS.init({
  duration: 800,
  once: true,
  offset: 60,
  disable: window.innerWidth < 768 ? false : false
});

// ========== HERO SWIPER ==========
const heroSwiper = new Swiper('.heroSwiper', {
  loop: true,
  autoplay: { delay: 6000, disableOnInteraction: false },
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  effect: 'fade',
  fadeEffect: { crossFade: true },
});

// ========== FEATURED PROPERTIES SWIPER ==========
const featSwiper = new Swiper('.featSwiper', {
  slidesPerView: 1,
  spaceBetween: 24,
  loop: true,
  autoplay: { delay: 4000, disableOnInteraction: false },
  breakpoints: {
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
    1280: { slidesPerView: 4 }
  },
  navigation: {
    nextEl: '.swiper-button-next-feat',
    prevEl: '.swiper-button-prev-feat'
  },
});

// ========== TESTIMONIALS SWIPER ==========
const testimonialSwiper = new Swiper('.testimonialSwiper', {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  autoplay: { delay: 4500 },
  pagination: { el: '.swiper-pagination', clickable: true },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 2 }
  }
});

// ========== MOBILE MENU ==========
const menuBtn = document.getElementById('menuBtn');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobile-menu');
const overlay = document.getElementById('menuOverlay');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (menuBtn) {
  menuBtn.addEventListener('click', openMobileMenu);
}
if (closeMenu) {
  closeMenu.addEventListener('click', closeMobileMenu);
}
if (overlay) {
  overlay.addEventListener('click', closeMobileMenu);
}

// Close mobile menu with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('open')) {
    closeMobileMenu();
  }
});

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === "#" || href === "") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========== DEMO FORM HANDLERS ==========
// Contact form
const contactForm = document.querySelector('form'); // first form (contact)
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for reaching out. A Vista agent will contact you soon.');
  });
}

// Newsletter form (the one inside the dark section)
const newsletterForm = document.querySelector('footer + section form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Subscribed! (demo)');
  });
}