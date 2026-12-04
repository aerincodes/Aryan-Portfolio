// ==========================================================================
// Aryan Harpal — Portfolio scripts
// ==========================================================================

const CONTACT_EMAIL = 'aryanprof2308@gmail.com';
const PHOTO_PATH = 'assets/images/aryan.jpeg';

// ---------- Mobile navigation ----------
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
});
navLinks.forEach(link => link.addEventListener('click', () => {
  navMenu.classList.remove('open');
  navToggle.innerHTML = '<i class="fas fa-bars"></i>';
}));

// ---------- Header background, scroll-spy, back-to-top ----------
const header = document.getElementById('header');
const sections = document.querySelectorAll('section[id]');
const backToTop = document.getElementById('back-to-top');

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  if (backToTop) backToTop.classList.toggle('visible', y > 600);

  const probe = y + 120;
  sections.forEach(section => {
    const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
    if (link && probe >= section.offsetTop && probe < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

// ---------- Reveal-on-scroll animations ----------
const revealTargets = document.querySelectorAll(
  '.section-header, .about-grid, .expertise-card, .skill-category-card, .project-card, .timeline-item, .cert-item-card, .contact-info-col, .contact-form'
);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}

// ---------- Profile photo: shown automatically once assets/images/aryan.jpg exists ----------
(function loadProfilePhoto() {
  const card = document.querySelector('.about-image-card');
  if (!card || card.querySelector('img')) return; // photo is already in the page
  const img = new Image();
  img.src = PHOTO_PATH;
  img.alt = 'Aryan Harpal';
  img.className = 'about-img';
  img.onload = () => { card.innerHTML = ''; card.appendChild(img); };
})();

// ---------- Resume button: warn instead of a 404 if the PDF hasn't been added ----------
(function checkResume() {
  const btn = document.getElementById('resume-btn');
  if (!btn || location.protocol === 'file:') return; // can't probe files when opened directly
  fetch(btn.getAttribute('href'), { method: 'HEAD' })
    .then(res => { if (!res.ok) throw new Error(); })
    .catch(() => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        alert('Resume coming soon. Please contact me at ' + CONTACT_EMAIL + ' for a copy.');
      });
    });
})();

// ---------- Contact form: opens the visitor's email app with the message filled in ----------
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('user-name').value.trim();
  const email = document.getElementById('user-email').value.trim();
  const subject = document.getElementById('user-subject').value.trim() || 'Portfolio enquiry';
  const message = document.getElementById('user-msg').value.trim();

  const body = `${message}\n\n---\nFrom: ${name}\nEmail: ${email}`;
  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject + ' - ' + name)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = 'Opening your email app… If nothing opens, email ' + CONTACT_EMAIL + ' directly.';
  formStatus.className = 'form-status success';
  contactForm.reset();
});
