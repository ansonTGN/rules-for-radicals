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

  // Context tabs: activismo / política / corporativo
  const contextTabs = [...document.querySelectorAll('.context-tab[data-context]')];
  const contextPanels = [...document.querySelectorAll('[data-context-panel]')];
  contextTabs.forEach(tab => tab.addEventListener('click', () => {
    const target = tab.dataset.context;
    contextTabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    contextPanels.forEach(panel => {
      const active = panel.dataset.contextPanel === target;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
  }));

  // Power diagnostic: visual bottleneck detector. Pedagogical, not predictive.
  const diagnostic = document.querySelector('#powerDiagnostic');
  if (diagnostic) {
    const inputs = [...diagnostic.querySelectorAll('input[type="range"][data-factor]')];
    const result = diagnostic.querySelector('#diagnosticResult');
    const advice = diagnostic.querySelector('#diagnosticAdvice');
    const adviceMap = {
      'Relaciones': 'Antes de escalar, invierte en conversaciones, confianza y responsabilidades recíprocas. Una red superficial falla bajo presión.',
      'Organización': 'Convierte voluntad en roles, procesos, responsables, calendario y memoria. Sin estructura, la capacidad depende de héroes individuales.',
      'Información': 'Reduce incertidumbre: verifica quién decide, qué procedimiento rige, qué datos faltan y qué actor conoce el cuello de botella.',
      'Alternativas': 'Construye opciones fuera de la negociación. Una parte que no puede decir no negocia desde dependencia, aunque tenga argumentos mejores.',
      'Coalición': 'Busca actores complementarios, no sólo afines. Una coalición potente combina recursos, legitimidad, acceso y públicos distintos.',
      'Estrategia': 'Formula el mecanismo causal: qué actor debe cambiar, qué incentivo debe variar y por qué esta secuencia de acciones podría producirlo.',
      'Legitimidad': 'Revisa proporcionalidad, consistencia y posibilidad de justificar públicamente la acción. La reputación es un activo de juegos repetidos.',
      'Institucionalización': 'Diseña desde ahora cómo fijar una eventual victoria en reglas, presupuestos, derechos, procedimientos, contratos o capacidades permanentes.'
    };

    const updateDiagnostic = () => {
      const values = inputs.map(input => ({ factor: input.dataset.factor, value: Number(input.value) }));
      values.forEach(({factor, value}) => {
        const row = diagnostic.querySelector(`[data-bar="${factor}"]`);
        if (!row) return;
        const fill = row.querySelector('b');
        const number = row.querySelector('em');
        if (fill) fill.style.width = `${value * 20}%`;
        if (number) number.textContent = value;
      });
      const min = Math.min(...values.map(v => v.value));
      const bottlenecks = values.filter(v => v.value === min).map(v => v.factor);
      if (result) result.textContent = bottlenecks.join(' · ');
      if (advice) {
        const messages = bottlenecks.slice(0, 2).map(name => adviceMap[name]);
        advice.textContent = messages.join(' ');
      }
    };
    inputs.forEach(input => input.addEventListener('input', updateDiagnostic));
    updateDiagnostic();
  }

})();
