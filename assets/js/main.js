document.documentElement.classList.add('js');

const CONTACT_EMAIL = 'aryanprof2308@gmail.com';
const WHATSAPP_NUMBER = '919777887178';

// Header: border once scrolled, scroll progress bar, back-to-top button.
const header = document.getElementById('site-header');
const progress = document.getElementById('progress');
const toTop = document.getElementById('to-top');

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle('scrolled', y > 8);
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  toTop.classList.toggle('show', y > 700);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu.
const nav = document.getElementById('nav');
const navToggle = document.getElementById('nav-toggle');

function setMenu(open) {
  nav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navToggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
}
navToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); navToggle.focus(); }
});

// Highlight the nav link for the section in view.
const navLinks = [...nav.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${entry.target.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Fade sections in as they scroll into view.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
  });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Project screens: buttons swap the screenshot shown in each project.
document.querySelectorAll('.case').forEach(project => {
  const image = project.querySelector('.case-img');
  const buttons = project.querySelectorAll('.screens button');
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    image.classList.add('swapping');
    const next = new Image();
    next.onload = next.onerror = () => {
      image.src = button.dataset.src;
      image.alt = button.dataset.alt;
      image.classList.remove('swapping');
    };
    next.src = button.dataset.src;
  }));
});

// Certificate lightbox.
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
document.querySelectorAll('.cert-thumb').forEach(thumb => thumb.addEventListener('click', () => {
  lightboxImg.src = thumb.dataset.full;
  lightboxImg.alt = thumb.querySelector('img').alt;
  lightbox.showModal();
}));
document.getElementById('lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

// Copy email address.
const emailCopy = document.getElementById('email-copy');
const emailHint = document.getElementById('email-copy-hint');
emailCopy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailCopy.dataset.email);
    emailCopy.classList.add('copied');
    emailHint.lastChild.textContent = 'Copied';
    setTimeout(() => { emailCopy.classList.remove('copied'); emailHint.lastChild.textContent = 'Copy'; }, 2000);
  } catch {
    window.location.href = `mailto:${emailCopy.dataset.email}`;
  }
});

// Contact form: opens WhatsApp or the visitor's email app with the message filled in.
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('user-name').value.trim();
  const message = document.getElementById('user-msg').value.trim();
  if (!name || !message) {
    formStatus.textContent = 'Please add your name and a message.';
    return;
  }

  // The typed message is kept in the form in case the app doesn't open.
  if (event.submitter?.value === 'email') {
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`;
    formStatus.textContent = `Opening your email app. If nothing happens, write to ${CONTACT_EMAIL}.`;
  } else {
    const text = encodeURIComponent(`Hi Aryan, this is ${name}. ${message}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');
    formStatus.textContent = 'Opening WhatsApp. Press send there to deliver your message.';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
