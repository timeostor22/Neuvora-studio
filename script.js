/* ============================================
   NEUVORA STUDIO — script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initGuideTyping();
  initRevealOnScroll();
  initPortalButtons();
  initTranslateDemo();
  document.getElementById('year').textContent = new Date().getFullYear();
});

/* ------------------------------------------
   1. Champ de particules (Noyau Neuvora)
   ------------------------------------------ */
function initParticles(){
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let width, height, particles;

  const COLORS = ['#4CF3FF', '#7C5CFF', '#FF4FD8'];
  const COUNT = 90;

  function resize(){
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles(){
    particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.6 + 0.2
    }));
  }

  function step(){
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(p.color, p.alpha);
      ctx.fill();
    });

    // liaisons discrètes entre particules proches
    for (let i = 0; i < particles.length; i++){
      for (let j = i + 1; j < particles.length; j++){
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110){
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(124,92,255,${0.08 * (1 - dist / 110)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(step);
  }

  function hexToRgba(hex, alpha){
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });

  resize();
  createParticles();
  step();
}

/* ------------------------------------------
   2. Effet de frappe pour la ligne du guide IA
   ------------------------------------------ */
function initGuideTyping(){
  const el = document.getElementById('guideLine');
  if (!el) return;

  const fullText = "Bienvenue. Je suis votre guide Neuvora. Quelle mission souhaitez-vous accomplir ?";
  let i = 0;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && i === 0){
        type();
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  observer.observe(el);

  function type(){
    if (i <= fullText.length){
      el.textContent = fullText.slice(0, i);
      i++;
      setTimeout(type, 28);
    }
  }
}

/* ------------------------------------------
   3. Révélation des blocs au scroll
   ------------------------------------------ */
function initRevealOnScroll(){
  const targets = document.querySelectorAll('.portal-card, .room-content, .room-visual, .footer-title, .footer-text');
  targets.forEach(t => t.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(t => observer.observe(t));
}

/* ------------------------------------------
   4. Boutons des portails -> message toast
   ------------------------------------------ */
function initPortalButtons(){
  const buttons = document.querySelectorAll('.btn-portal');
  const toast = document.getElementById('toast');
  let hideTimeout;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const message = btn.dataset.msg || 'Votre demande a été transmise à Neuvora Studio.';
      toast.textContent = message;
      toast.classList.add('show');

      clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => {
        toast.classList.remove('show');
      }, 3200);
    });
  });
}

/* ------------------------------------------
   5. Démo Neuvora Translate
   ------------------------------------------ */
function initTranslateDemo(){
  const source = document.getElementById('tdSource');
  const target = document.getElementById('tdTarget');
  const lang = document.getElementById('tdLang');
  if (!source || !target || !lang) return;

  const phrases = [
    { fr: 'Bienvenue chez Neuvora', code: 'EN', out: 'Welcome to Neuvora' },
    { fr: 'Votre projet commence ici', code: 'ES', out: 'Su proyecto comienza aquí' },
    { fr: 'La créativité augmentée', code: 'EN', out: 'Augmented creativity' },
    { fr: 'Un studio, trois univers', code: 'DE', out: 'Ein Studio, drei Welten' }
  ];

  let i = 0;

  setInterval(() => {
    i = (i + 1) % phrases.length;
    const p = phrases[i];

    [source, target, lang].forEach(el => el.style.opacity = 0);

    setTimeout(() => {
      source.textContent = p.fr;
      target.textContent = p.out;
      lang.textContent = p.code;
      [source, target, lang].forEach(el => {
        el.style.transition = 'opacity .4s ease';
        el.style.opacity = 1;
      });
    }, 400);
  }, 3600);
}
