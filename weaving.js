(() => {
  const root = document.querySelector('[data-weaving]');
  const wall = root.querySelector('.motif-wall');
  const toggle = root.querySelector('.wall-toggle');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 660px)');
  const tablet = matchMedia('(max-width: 960px)');
  const story = document.querySelector('.weave-story');
  let paused = reduced.matches;
  let visible = false;
  let built = false;

  // First visible pair, subsequent motifs, duration and starting position in column widths.
  const strips = [
    [[20,18,11,23], 40, 1.87],
    [[7,22,3,15], 49, 2.42],
    [[6,8,12,2], 44, .46],
    [[4,21,9,17], 53, 1.24],
    [[14,20,10,13], 37, 1.95],
    [[8,16,1,19], 48, 2.52],
    [[5,18,2,22], 43, 2.55]
  ];
  const short = new Set([2,3,15,19,21,23]);
  const locationOf = (n,colour) => 'assets/weaving/p' + String(n).padStart(2,'0') + colour + '.webp';

  function makeStrip([motifs, seconds, offset], i) {
    const strip = document.createElement('div');
    strip.className = 'motif-strip';
    const group = document.createElement('div');
    const period = motifs.reduce((sum,n) => sum + 960 / (short.has(n) ? 365 : 356) + .067, 0);
    const progress = offset / period;
    strip.style.setProperty('--cycle',seconds + 's');
    strip.style.animationDelay = -(i % 2 ? 1 - progress : progress) * seconds + 's';
    for (const [index, n] of motifs.entries()) {
      const panel = document.createElement('div');
      panel.className = 'motif-panel';
      const img = new Image(short.has(n) ? 365 : 356, 960);
      img.alt = '';
      img.decoding = 'async';
      img.src = locationOf(n,'b');
      const colour = img.cloneNode();
      colour.src = locationOf(n,'c');
      colour.className = 'motif-colour';
      // Stagger the accents across the original black and coloured pairs.
      panel.style.setProperty('--phase', -((i * 7 + index * 11) % 29 + 1) + 's');
      panel.append(img, colour);
      group.append(panel);
    }
    // Keeping the final gap in each copy makes the loop invisible at its seam.
    strip.append(group, group.cloneNode(true));
    return strip;
  }

  function build() {
    if (!built) return;
    const order = mobile.matches ? [2,3,4] : tablet.matches ? [1,2,3,4,5] : [0,1,2,3,4,5,6];
    wall.replaceChildren(...order.map((id,i) => makeStrip(strips[id], i)));
  }

  function updateMotion() {
    wall.classList.toggle('moving', visible && !paused && !document.hidden);
    toggle.classList.toggle('stopped', paused);
    const zh = document.documentElement.lang === 'zh';
    const label = paused ? (zh ? '播放纹样动画' : 'Play pattern animation') :
      (zh ? '暂停纹样动画' : 'Pause pattern animation');
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  function onView(inView) {
    visible = inView;
    if (visible && !built) { built = true; build(); }
    updateMotion();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => onView(entries[0].isIntersecting));
    observer.observe(root);
  } else onView(true);
  if (story) onView(true);
  toggle.hidden = false;
  toggle.addEventListener('click', () => { paused = !paused; updateMotion(); });
  for (const breakpoint of [mobile, tablet]) breakpoint.addEventListener('change', build);
  reduced.addEventListener('change', () => { paused = reduced.matches; updateMotion(); });
  document.addEventListener('visibilitychange', updateMotion);
  new MutationObserver(updateMotion).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  updateMotion();
  if (!story) return;

  // Share the homepage's language selection and keep the English HTML readable without JS.
  const translated = Array.from(document.querySelectorAll('[data-zh]'), el => [el, el.textContent]);
  const labels = Array.from(document.querySelectorAll('[data-label-zh]'), el => [el, el.getAttribute('aria-label')]);
  initSiteLanguage(lang => {
    const zh = lang === 'zh';
    document.documentElement.lang = lang;
    document.title = zh ? '织颜纺颂 · 劳奕臻' : 'Weaving with AI · Yizhen Lao';
    translated.forEach(([el,en]) => { el.textContent = zh ? el.dataset.zh : en; });
    labels.forEach(([el,en]) => el.setAttribute('aria-label', zh ? el.dataset.labelZh : en));
    document.querySelectorAll('[data-lang]').forEach(el =>
      el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
  });

  const films = [...story.querySelectorAll('video')];
  const options = story.querySelector('.weave-options');
  const buttons = [...options.querySelectorAll('button')];
  const manuallyPaused = new Set();
  const active = new Set();
  function syncFilm(video) {
    const show = active.has(video) && !video.closest('figure').hidden && !document.hidden;
    if (!show) {
      if (!video.paused) video.pause();
    } else if (!reduced.matches && !manuallyPaused.has(video) && video.paused) {
      video.play().catch(() => {}); // The poster and native controls remain available.
    }
  }
  function choose(mode) {
    buttons.forEach(button => {
      const current = button.dataset.weaveMode === mode;
      const figure = document.getElementById(button.getAttribute('aria-controls'));
      figure.hidden = !current;
      button.setAttribute('aria-pressed', String(current));
      const film = figure.querySelector('video');
      if (!current) active.delete(film);
      syncFilm(film);
    });
  }
  choose('large');
  buttons.forEach(button => button.addEventListener('click', () => choose(button.dataset.weaveMode)));
  options.hidden = false;
  if ('IntersectionObserver' in window) {
    const filmObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const film = entry.target;
        if (entry.intersectionRatio >= .38) active.add(film);
        else active.delete(film);
        syncFilm(film);
      }
    }, {threshold:[0,.38]});
    for (const film of films) {
      film.addEventListener('pause', () => {
        if (active.has(film) && !document.hidden) manuallyPaused.add(film);
      });
      film.addEventListener('play', () => manuallyPaused.delete(film));
      filmObserver.observe(film);
    }
    document.addEventListener('visibilitychange', () => films.forEach(syncFilm));
    reduced.addEventListener('change', () => {
      if (reduced.matches) films.forEach(film => film.pause());
    });
  }
})();
