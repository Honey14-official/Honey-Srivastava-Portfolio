const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const setActiveLink = () => {
  const scrollPos = window.scrollY + 120;
  sections.forEach((section) => {
    const id = section.getAttribute('id');
    const link = document.querySelector(`.site-nav a[href="#${id}"]`);
    if (!link) return;

    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
};
window.addEventListener('scroll', setActiveLink);
setActiveLink();

const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.projects-grid .card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const selected = btn.dataset.filter;

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const shouldShow = selected === 'all' || category.includes(selected);
      card.classList.toggle('hidden', !shouldShow);
    });
  });
});

const accordionItems = document.querySelectorAll('.accordion-item');
accordionItems.forEach((item) => {
  item.querySelector('.accordion-trigger').addEventListener('click', () => {
    accordionItems.forEach((other) => {
      if (other !== item) other.classList.remove('open');
    });
    item.classList.toggle('open');
  });
});

const quotes = [
  {
    quote:
      '“Honey is detail-oriented and incredibly dependable with project deadlines.”',
    author: '— Team Lead, Internship Project',
  },
  {
    quote:
      '“A great collaborator who translates rough ideas into polished experiences.”',
    author: '— Design Mentor',
  },
  {
    quote:
      '“She takes initiative and improves both the codebase and team communication.”',
    author: '— Open Source Maintainer',
  },
];

let quoteIndex = 0;
const quoteEl = document.getElementById('quote');
const authorEl = document.getElementById('author');
const nextBtn = document.getElementById('next-testimonial');

nextBtn.addEventListener('click', () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  quoteEl.textContent = quotes[quoteIndex].quote;
  authorEl.textContent = quotes[quoteIndex].author;
});

const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    formMessage.textContent = 'Please fill in all required fields correctly.';
    formMessage.style.color = '#fca5a5';
    return;
  }

  formMessage.textContent = 'Thanks! Your message is ready to be sent.';
  formMessage.style.color = '#86efac';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
