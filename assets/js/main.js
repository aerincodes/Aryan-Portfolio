// Project screens: buttons swap the screenshot shown in each project.
document.querySelectorAll('.project').forEach(project => {
  const image = project.querySelector(':scope > img');
  const buttons = project.querySelectorAll('.screens button');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    image.src = button.dataset.src;
    image.alt = button.dataset.alt;
  }));
});

// Contact form: opens WhatsApp or the visitor's email app with the message filled in.
const CONTACT_EMAIL = 'aryanprof2308@gmail.com';
const WHATSAPP_NUMBER = '919777887178';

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
