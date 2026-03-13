(() => {
  const body = document.body;
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-nav a');

  const isMenuOpen = () => mobileMenu.classList.contains('is-open');

  const openMenu = () => {
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'メニューを閉じる');
    body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'メニューを開く');
    body.style.overflow = '';
  };

  const toggleMenu = () => {
    if (isMenuOpen()) {
      closeMenu();
      return;
    }
    openMenu();
  };

  if (menuToggle && menuClose && mobileMenu) {
    menuToggle.addEventListener('click', toggleMenu);
    menuClose.addEventListener('click', closeMenu);

    mobileMenu.addEventListener('click', (event) => {
      if (event.target === mobileMenu) {
        closeMenu();
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });
  }

  const slides = Array.from(document.querySelectorAll('[data-slide]'));
  const dotsContainer = document.getElementById('heroDots');
  let currentIndex = 0;
  let timerId = null;

  const renderDots = () => {
    if (!dotsContainer || slides.length <= 1) return;

    slides.forEach((_, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `スライド${index + 1}へ移動`);
      button.addEventListener('click', () => {
        showSlide(index);
        restartTimer();
      });
      dotsContainer.appendChild(button);
    });
  };

  const updateDots = () => {
    if (!dotsContainer) return;
    const dots = dotsContainer.querySelectorAll('button');
    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === currentIndex);
    });
  };

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === index);
    });
    currentIndex = index;
    updateDots();
  };

  const nextSlide = () => {
    const nextIndex = (currentIndex + 1) % slides.length;
    showSlide(nextIndex);
  };

  const restartTimer = () => {
    if (timerId) {
      window.clearInterval(timerId);
    }
    if (slides.length > 1) {
      timerId = window.setInterval(nextSlide, 5000);
    }
  };

  if (slides.length > 0) {
    renderDots();
    showSlide(0);
    restartTimer();
  }
})();
