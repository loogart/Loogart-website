(() => {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const videos = [...document.querySelectorAll('video[data-motion-video]')];
  const images = [...document.querySelectorAll('[data-motion-image]')];
  let paused = mediaQuery.matches;
  const visible = new Set();
  const sync = () => {
    document.body.classList.toggle('motion-paused', paused);
    videos.forEach(video => {
      if (!paused && !document.hidden && visible.has(video)) {
        if (!video.src) video.src = video.dataset.motionVideo;
        video.play().catch(() => {});
      } else video.pause();
    });
    images.forEach(image => { image.src = paused || document.hidden || !visible.has(image) ? image.dataset.stillImage : image.dataset.motionImage; });
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => { entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)); sync(); }, { threshold:0.05 });
    [...videos,...images].forEach(media => observer.observe(media));
  } else [...videos,...images].forEach(media => visible.add(media));
  mediaQuery.addEventListener('change', event => { paused = event.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  sync();
})();
