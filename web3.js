/* ==============================
   web3.js — GYS IMPORTPLAST
   Funcionalidades interactivas
   ============================== */

// -------- NAVBAR RESPONSIVE --------
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');

navToggle.addEventListener('click', () => {
  navList.classList.toggle('show');
});

// Cerrar menú al hacer click en enlace
document.querySelectorAll('.nav-list a').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('show');
  });
});

// -------- SCROLL NAVBAR --------
const topbar = document.querySelector('.topbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    topbar.classList.add('scrolled');
  } else {
    topbar.classList.remove('scrolled');
  }

  revealOnScroll();
});

// -------- REVEAL ANIMATION --------
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;
  const revealPoint = 150;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('visible');
    } else {
      el.classList.remove('visible');
    }
  });
}

// Inicializar reveal al cargar
document.addEventListener('DOMContentLoaded', revealOnScroll);

// -------- ENCUESTA REDIRECCIÓN --------
const surveyBtn = document.querySelectorAll('.survey-btn');

surveyBtn.forEach(btn => {
  btn.addEventListener('click', () => {
    // Abrir la encuesta en otra pestaña
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSc-Onbavm7SRagN_eTTlL9JOaNyu', '_blank');
  });
});

// -------- BOTÓN WHATSAPP --------
const wspBtn = document.querySelector('.wsp-float');

if (wspBtn) {
  wspBtn.addEventListener('click', () => {
    window.open('https://wa.me/51954127066', '_blank');
  });
}

// -------- SMOOTH SCROLL PARA LINKS INTERNOS --------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
