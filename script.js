(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const progress = document.querySelector('.progress > span');

  const saved = localStorage.getItem('alinsky-theme');
  if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
  else root.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  const updateThemeLabel = () => {
    if (!toggle) return;
    const dark = root.dataset.theme === 'dark';
    toggle.textContent = dark ? '☀' : '◐';
    toggle.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
  };
  updateThemeLabel();
  toggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('alinsky-theme', root.dataset.theme);
    updateThemeLabel();
  });

  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0}%`;
  };
  addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const tabs = [...document.querySelectorAll('.archive-tab[data-gallery]')];
  const panels = [...document.querySelectorAll('[data-gallery-panel]')];
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const target = tab.dataset.gallery;
    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    panels.forEach(panel => {
      const active = panel.dataset.galleryPanel === target;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
  }));

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  const navLinks = [...document.querySelectorAll('.topnav a[href^="#"]')];
  const sections = [...document.querySelectorAll('main section[id]')];
  if (navLinks.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach(link => link.setAttribute('aria-current', String(link.hash === `#${visible.target.id}`)));
    }, { threshold: [0.25, 0.5, 0.75], rootMargin: '-20% 0px -55% 0px' });
    sections.forEach(section => navObserver.observe(section));
  }
})();
