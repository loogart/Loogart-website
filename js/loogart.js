const THEME_STORAGE_KEY = 'loogart-theme';
const NIGHT_START_HOUR = 18;
const NIGHT_END_HOUR = 6;

function getTimezoneTheme() {
  const localHour = new Date().getHours();
  return localHour >= NIGHT_START_HOUR || localHour < NIGHT_END_HOUR ? 'dark' : 'light';
}

function getInitialTheme() {
  if (document.body.dataset.defaultTheme) return document.body.dataset.defaultTheme;
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  return getTimezoneTheme();
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function updateThemeToggleLabel() {
  const themeToggles = document.querySelectorAll('[data-theme-toggle]');
  if (!themeToggles.length) {
    return;
  }
  const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const shouldSwitchToDark = activeTheme !== 'dark';
  const french = document.documentElement.lang === 'fr';
  const nextThemeLabel = french ? (shouldSwitchToDark ? 'Sombre' : 'Clair') : (shouldSwitchToDark ? 'Dark' : 'Light');
  const icon = shouldSwitchToDark ? '<path d="M20 14a8 8 0 0 1-10-10A8 8 0 1 0 20 14Z"/>' : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>';
  themeToggles.forEach(function (themeToggle) {
    themeToggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' + icon + '</svg> <span>' + nextThemeLabel + '</span>';
    themeToggle.setAttribute(
      'aria-label',
      french ? (shouldSwitchToDark ? 'Passer au mode sombre' : 'Passer au mode clair') : (shouldSwitchToDark ? 'Switch to dark mode' : 'Switch to light mode')
    );
  });
}

function toggleTheme() {
  const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  updateThemeToggleLabel();
}

applyTheme(getInitialTheme());

document.addEventListener('click', function (event) {
  const themeToggle = event.target.closest('[data-theme-toggle]');
  if (!themeToggle) {
    return;
  }
  toggleTheme();
});

window.addEventListener('load', updateFooterYear);

function initNewWorkLightbox() {
  const grid = document.querySelector('.new-work-grid');
  if (!grid) {
    return;
  }

  const images = Array.from(grid.querySelectorAll('img.new-work-media'));
  if (!images.length) {
    return;
  }

  const lightbox = document.createElement('div');
  lightbox.className = 'new-work-lightbox';
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML = `
    <button type="button" class="new-work-lightbox-btn new-work-lightbox-close" aria-label="${document.documentElement.lang === 'fr' ? 'Fermer la visionneuse' : 'Close image viewer'}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
    <button type="button" class="new-work-lightbox-btn new-work-lightbox-prev" aria-label="${document.documentElement.lang === 'fr' ? 'Image précédente' : 'Previous image'}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></button>
    <img class="new-work-lightbox-preview new-work-lightbox-preview-prev" src="" alt="" aria-hidden="true">
    <img class="new-work-lightbox-media" src="" alt="">
    <img class="new-work-lightbox-preview new-work-lightbox-preview-next" src="" alt="" aria-hidden="true">
    <button type="button" class="new-work-lightbox-btn new-work-lightbox-next" aria-label="${document.documentElement.lang === 'fr' ? 'Image suivante' : 'Next image'}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>
  `;
  document.body.appendChild(lightbox);

  const media = lightbox.querySelector('.new-work-lightbox-media');
  const prevPreview = lightbox.querySelector('.new-work-lightbox-preview-prev');
  const nextPreview = lightbox.querySelector('.new-work-lightbox-preview-next');
  const prevBtn = lightbox.querySelector('.new-work-lightbox-prev');
  const nextBtn = lightbox.querySelector('.new-work-lightbox-next');
  const closeBtn = lightbox.querySelector('.new-work-lightbox-close');
  let activeIndex = 0;
  let isOpen = false;
  let wheelLock = false;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchInProgress = false;

  function render(index) {
    const image = images[index];
    const prevIndex = (index - 1 + images.length) % images.length;
    const nextIndex = (index + 1) % images.length;
    const prevImage = images[prevIndex];
    const nextImage = images[nextIndex];

    media.src = image.currentSrc || image.src;
    media.alt = image.alt || 'Loogart artwork';
    prevPreview.src = prevImage.currentSrc || prevImage.src;
    prevPreview.alt = prevImage.alt || 'Previous artwork';
    nextPreview.src = nextImage.currentSrc || nextImage.src;
    nextPreview.alt = nextImage.alt || 'Next artwork';
  }

  function openAt(index) {
    activeIndex = index;
    render(activeIndex);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    isOpen = true;
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    isOpen = false;
  }

  function step(offset) {
    activeIndex = (activeIndex + offset + images.length) % images.length;
    render(activeIndex);
  }

  images.forEach(function (image, index) {
    const card = image.closest('.new-work-card');
    if (card) {
      card.addEventListener('click', function (event) {
        event.preventDefault();
        openAt(index);
      });
    } else {
      image.addEventListener('click', function () {
        openAt(index);
      });
    }
  });

  prevBtn.addEventListener('click', function () {
    step(-1);
  });

  nextBtn.addEventListener('click', function () {
    step(1);
  });

  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  lightbox.addEventListener('wheel', function (event) {
    if (!isOpen) {
      return;
    }
    event.preventDefault();
    if (wheelLock) {
      return;
    }
    wheelLock = true;
    if (event.deltaY > 0) {
      step(1);
    } else {
      step(-1);
    }
    setTimeout(function () {
      wheelLock = false;
    }, 160);
  }, { passive: false });

  lightbox.addEventListener('touchstart', function (event) {
    if (!isOpen || event.touches.length !== 1) {
      return;
    }
    touchInProgress = true;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });

  lightbox.addEventListener('touchend', function (event) {
    if (!isOpen || !touchInProgress || !event.changedTouches.length) {
      return;
    }
    touchInProgress = false;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;
    const horizontalSwipe = Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY);
    if (!horizontalSwipe) {
      return;
    }
    if (deltaX < 0) {
      step(1);
    } else {
      step(-1);
    }
  }, { passive: true });

  document.addEventListener('keydown', function (event) {
    if (!isOpen) {
      return;
    }
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      step(-1);
    } else if (event.key === 'ArrowRight') {
      step(1);
    }
  });
}

function initAosForAppearImages() {
  const appearImages = document.querySelectorAll('img.appear-1');
  if (!appearImages.length) {
    return;
  }

  appearImages.forEach(function (image, index) {
    if (!image.hasAttribute('data-aos')) {
      image.setAttribute('data-aos', 'fade-up');
    }
    if (!image.hasAttribute('data-aos-duration')) {
      image.setAttribute('data-aos-duration', '1000');
    }
    if (!image.hasAttribute('data-aos-offset')) {
      image.setAttribute('data-aos-offset', '120');
    }
    if (!image.hasAttribute('data-aos-easing')) {
      image.setAttribute('data-aos-easing', 'ease-out');
    }
    if (!image.hasAttribute('data-aos-delay')) {
      image.setAttribute('data-aos-delay', String(index * 80));
    }
  });

  function startAos() {
    if (window.AOS && typeof window.AOS.init === 'function') {
      window.AOS.init({
        once: true,
        mirror: false,
        duration: 1000
      });
      window.AOS.refresh();
    }
  }

  if (!document.querySelector('link[data-loogart-aos]')) {
    const aosStylesheet = document.createElement('link');
    aosStylesheet.rel = 'stylesheet';
    aosStylesheet.href = 'https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css';
    aosStylesheet.setAttribute('data-loogart-aos', 'true');
    document.head.appendChild(aosStylesheet);
  }

  if (window.AOS && typeof window.AOS.init === 'function') {
    startAos();
    return;
  }

  const existingAosScript = document.querySelector('script[data-loogart-aos]');
  if (existingAosScript) {
    existingAosScript.addEventListener('load', startAos, { once: true });
    return;
  }

  const aosScript = document.createElement('script');
  aosScript.src = 'https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js';
  aosScript.setAttribute('data-loogart-aos', 'true');
  aosScript.onload = startAos;
  document.body.appendChild(aosScript);
}


$(document).ready(function () {
    initNewWorkLightbox();
    initAosForAppearImages();
    //flickity
    $('.montreal-carousel').flickity({
        // options
        cellAlign: 'left',
        contain: true,
        accessibility: true,
        imagesLoaded: true
    });
    $('.sb-carousel').flickity({
        // options
        cellAlign: 'left',
        contain: true,
        accessibility: true,
        pageDots: false,
        imagesLoaded: true
    });
    $('.ets-carousel').flickity({
        // options
        cellAlign: 'left',
        contain: true,
        accessibility: true,
        pageDots: false,
        imagesLoaded: true
    });

    $('.upa-carousel').flickity({
        // options
        cellAlign: 'left',
        contain: true,
        accessibility: true,
        pageDots: false,
        imagesLoaded: true
    });
    var loc = window.location.href; // returns the full URL
    if (/about/.test(loc)) {
        $("#aboutPage").addClass("active");
    } else if (/contact/.test(loc)) {
        $("#contactPage").addClass("active");
    } else if (/shop/.test(loc)) {
        $("#shopPage").addClass("active");
    }
});

// interval and custom config passed to reveal
if (typeof ScrollReveal === 'function') {
    window.sr = ScrollReveal();
    sr.reveal('.appear-2', {
        duration: 500,
        delay: 0,
        origin: 'bottom',
        distance: '0px',
        opacity: 0,
        scale: 0.9,
        easing: 'ease-in-out',
        mobile: true,
        reset: false,
        useDelay: 'onload',
        viewFactor: 0.2
    }, 250);
}
