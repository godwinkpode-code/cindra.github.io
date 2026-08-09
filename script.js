const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section, .contact-section');

function setActiveNav() {
  const scrollPosition = window.scrollY + window.innerHeight / 3;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id') || 'contact';
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollPosition >= top && scrollPosition < top + height) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

function smoothScroll(event) {
  const button = event.target.closest('button[data-target]');
  if (button) {
    const target = document.querySelector(button.dataset.target);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  const instagramButton = event.target.closest('button[data-instagram]');
  if (instagramButton) {
    window.open(instagramButton.dataset.instagram, '_blank');
    return;
  }

  if (event.target.matches('.nav-links a')) {
    const target = document.querySelector(event.target.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

window.addEventListener('scroll', setActiveNav);
window.addEventListener('load', () => {
  setActiveNav();
  document.body.classList.add('loaded');
});

document.addEventListener('click', smoothScroll);

const heroCard = document.querySelector('.hero-card');
if (heroCard) {
  heroCard.classList.add('hero-card-animate');
}
