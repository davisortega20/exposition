const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const playConceptBtn = document.getElementById('play-concept-btn');
const audioConcepto = document.getElementById('audio-concepto');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (playConceptBtn && audioConcepto) {
  playConceptBtn.addEventListener('click', () => {
    // Reproducir el audio MP3
    audioConcepto.src = 'mp3/el-documentalista-sound-intro.mp3';
    audioConcepto.currentTime = 0;
    audioConcepto.play();
    playConceptBtn.innerHTML = '<span class="link-icon">🔊</span> Reproduciendo...';
    
    // Scroll épico a la sección ¿Qué es?
    setTimeout(() => {
      const targetSection = document.getElementById('que-es');
      if (targetSection) {
        epicScrollTo(targetSection, 1500);
        targetSection.classList.add('epic-highlight');
        setTimeout(() => targetSection.classList.remove('epic-highlight'), 2000);
      }
    }, 500);
  });
  
  // Restaurar texto del botón cuando termine el audio
  audioConcepto.addEventListener('ended', () => {
    playConceptBtn.innerHTML = '<span class="link-icon">▶️</span> Entrar al concepto';
  });
}

function epicScrollTo(target, duration) {
  const start = window.pageYOffset;
  const targetY = target.getBoundingClientRect().top + start - 24;
  const distance = targetY - start;
  const startTime = performance.now();

  function easeOutQuint(t) {
    return 1 - Math.pow(1 - t, 5);
  }

  function step(currentTime) {
    const time = Math.min(1, (currentTime - startTime) / duration);
    const eased = easeOutQuint(time);
    window.scrollTo(0, start + distance * eased);

    if (time < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}



