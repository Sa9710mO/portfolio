/* =====================================================
   SAMUEL ORTEGA — PORTFOLIO  |  VAPORWAVE THEME
   ===================================================== */

/* ── CLOCK ── */
function updateClock() {
  const pad = n => String(n).padStart(2, '0');
  const d   = new Date();
  const el  = document.getElementById('sb-clock');
  if (el) el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
updateClock();
setInterval(updateClock, 1000);


/* ── BOOT SEQUENCE ── */
(function () {
  const boot  = document.getElementById('boot');
  const lines = document.getElementById('boot-lines');
  if (!boot) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { boot.style.display = 'none'; return; }

  const seq = [
    'SYS_DEV.OS &mdash; rutina de arranque',
    'cargando módulos creativos ........ <span style="color:var(--cyan)">OK</span>',
    'montando proyectos /dev/portafolio  <span style="color:var(--cyan)">OK</span>',
    'conectando API de Claude .......... <span style="color:var(--cyan)">OK</span>',
    'ubicación: LEÓN · GTO · MX ........ <span style="color:var(--cyan)">OK</span>',
    'estado: <span style="color:var(--green)">DISPONIBLE PARA PROYECTOS</span>',
    'iniciando interfaz<span class="boot-cursor">_</span>',
  ];

  function dismiss() {
    boot.style.opacity = '0';
    setTimeout(() => { boot.style.display = 'none'; }, 520);
  }

  let i = 0;
  function next() {
    if (i >= seq.length) { setTimeout(dismiss, 700); return; }
    const div = document.createElement('div');
    div.className = 'boot-line';
    div.innerHTML = seq[i];
    lines.appendChild(div);
    requestAnimationFrame(() => { div.style.opacity = '1'; });
    i++;
    setTimeout(next, 265);
  }
  next();

  function skip() {
    dismiss();
    window.removeEventListener('keydown', skip);
    boot.removeEventListener('click', skip);
  }
  window.addEventListener('keydown', skip);
  boot.addEventListener('click', skip);
})();


document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ── */
  const ring = document.getElementById('cursor-ring');
  const dot  = document.getElementById('cursor-dot');
  let mx = -100, my = -100, rx = -100, ry = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function lerp() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(lerp);
  })();

  document.querySelectorAll('a, button, .card, .skill-chip, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });

  document.addEventListener('mouseleave', () => {
    ring.style.opacity = '0'; dot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    ring.style.opacity = '1'; dot.style.opacity = '1';
  });


  /* ── FLOATING PARTICLES ── */
  const colors = ['#ff71ce', '#01cdfe', '#b967ff', '#05ffa1', '#fffb96'];
  const wrap   = document.getElementById('particles');
  for (let i = 0; i < 52; i++) {
    const el   = document.createElement('div');
    el.className = 'p';
    const c    = colors[i % colors.length];
    const size = Math.random() > 0.72 ? 3 : 2;
    el.style.cssText = [
      `left:${Math.random() * 100}%`,
      `width:${size}px`, `height:${size}px`,
      `background:${c}`, `box-shadow:0 0 6px ${c}`,
      `animation-duration:${7 + Math.random() * 15}s`,
      `animation-delay:${Math.random() * 12}s`,
      `--d:${(Math.random() - .5) * 240}px`,
    ].join(';');
    wrap.appendChild(el);
  }


  /* ── TYPING EFFECT (hero subtitle) ── */
  const lines = [
    'Sitios que nadie más tiene — código a mano, cero plantillas.',
    'Landing pages con animación, interacción e IA para negocios y creadores.',
    'Freelance developer en León, GTO. Disponible para nuevos proyectos.',
  ];
  const subEl   = document.getElementById('hero-sub-text');
  let lineIdx   = 0, charIdx = 0, deleting = false, pauseCount = 0;

  function typeLoop() {
    const line = lines[lineIdx];
    if (!deleting) {
      if (charIdx < line.length) {
        subEl.textContent = line.slice(0, ++charIdx);
        setTimeout(typeLoop, 28 + Math.random() * 22);
      } else {
        pauseCount++;
        if (pauseCount < 2) { setTimeout(typeLoop, 2400); return; }
        pauseCount = 0; deleting = true;
        setTimeout(typeLoop, 900);
      }
    } else {
      if (charIdx > 0) {
        subEl.textContent = line.slice(0, --charIdx);
        setTimeout(typeLoop, 13);
      } else {
        deleting = false;
        lineIdx  = (lineIdx + 1) % lines.length;
        setTimeout(typeLoop, 420);
      }
    }
  }
  typeLoop();


  /* ── SCROLL: NAV SHRINK + ACTIVE LINK ── */
  const nav      = document.querySelector('nav');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);

    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 180) current = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });


  /* ── HAMBURGER MENU ── */
  const burger  = document.getElementById('nav-burger');
  const navList = document.querySelector('.nav-links');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navList.classList.toggle('open');
  });
  navList.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      navList.classList.remove('open');
    });
  });


  /* ── ANIMATED STAT COUNTERS ── */
  const statEls = document.querySelectorAll('.stat-num[data-target]');
  const statIO  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      statIO.unobserve(e.target);
      const target = +e.target.dataset.target;
      const suffix = e.target.dataset.suffix || '';
      if (target === 0) { e.target.textContent = '0' + suffix; return; }
      let val = 0;
      const step = Math.ceil(target / 60);
      const tick = () => {
        val = Math.min(val + step, target);
        e.target.textContent = val + suffix;
        if (val < target) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => statIO.observe(el));


  /* ── FADE-IN ON SCROLL ── */
  const fiIO = new IntersectionObserver(
    es => es.forEach(e => e.isIntersecting && e.target.classList.add('on')),
    { threshold: 0.1 }
  );
  document.querySelectorAll('.fi').forEach(el => fiIO.observe(el));


  /* ── PROJECT FILTER ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.card[data-tags]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const tags = card.dataset.tags || '';
        card.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
      });
    });
  });


  /* ── TOAST ON EMAIL CLICK ── */
  const toast = document.getElementById('toast');
  document.querySelectorAll('a[href^="mailto"]').forEach(a => {
    a.addEventListener('click', () => {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3200);
    });
  });


  /* ── TILT EFFECT ON CARDS ── */
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width  - 0.5;
      const cy = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `translateY(-6px) rotateY(${cx * 8}deg) rotateX(${-cy * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  /* ── INTERACTIVE TERMINAL ── */
  const termBody  = document.getElementById('termBody');
  const termForm  = document.getElementById('termForm');
  const termInput = document.getElementById('termInput');
  if (!termBody || !termForm || !termInput) return;

  function print(html) {
    const d = document.createElement('div');
    d.className = 'term-line';
    d.innerHTML = html;
    termBody.appendChild(d);
    termBody.scrollTop = termBody.scrollHeight;
  }
  function gap() { print('&nbsp;'); }

  const cmds = {
    help() {
      print('<span class="term-cy">COMANDOS DISPONIBLES</span>');
      print('  <span class="term-am">whoami</span>      &nbsp;quién soy');
      print('  <span class="term-am">proyectos</span>   &nbsp;trabajos destacados');
      print('  <span class="term-am">stack</span>       &nbsp;herramientas y tecnologías');
      print('  <span class="term-am">servicios</span>   &nbsp;qué construyo');
      print('  <span class="term-am">contacto</span>    &nbsp;cómo contactarme');
      print('  <span class="term-am">clear</span>       &nbsp;limpiar pantalla');
    },
    whoami() {
      print('<span class="term-cy">// OPERADOR</span>');
      print('Desarrollador web freelance en León, Guanajuato.');
      print('Estudiante de programación y mecatrónica.');
      print('Construyo sitios <span class="term-mu">codificados a mano</span> con foco en animación, interacción e IA.');
    },
    proyectos() {
      print('<span class="term-cy">// PROYECTOS</span>');
      print('  <span class="term-am">[📖]</span> Beacon Hills Bestiary  <span class="term-mu">libro interactivo · SVG · CSS 3D</span>');
      print('  <span class="term-am">[🧮]</span> vale.exe               <span class="term-mu">calculadora con Claude API</span>');
      print('  <span class="term-am">[🦸]</span> Deadpool / Regeneración <span class="term-mu">animación anatómica SVG</span>');
      print('<span class="term-mu">→ baja a la sección Proyectos para verlos en vivo.</span>');
    },
    stack() {
      print('<span class="term-cy">// STACK</span>');
      print('  Editor ...... VS Code + Claude AI');
      print('  Frontend .... JavaScript · HTML · CSS (vanilla)');
      print('  Lenguajes ... Python · visión por computadora');
      print('  Extra ....... SVG · animación · integración de APIs');
    },
    servicios() {
      print('<span class="term-cy">// SERVICIOS</span>');
      print('  · Sitios personalizados para negocios y creadores');
      print('  · Landing pages con animación e interacción');
      print('  · Herramientas web con IA integrada');
      print('  · Rediseños: de plantilla genérica a algo único');
    },
    contacto() {
      print('<span class="term-cy">// CONTACTO</span>');
      print('  email ...... <a href="mailto:samuel.ortega.100812@gmail.com">samuel.ortega.100812@gmail.com</a>');
      print('  whatsapp ... <a href="https://wa.me/524771211134">+52 477 121 1134</a>');
    },
    clear() { termBody.innerHTML = ''; },
    /* easter eggs */
    audi()  { print('<span class="term-am">🏁 objetivo desbloqueado:</span> Audi R8. cada sitio entregado nos acerca.'); },
    cafe()  { print('<span class="term-mu">preparando café .................. listo. seguimos.</span>'); },
    sudo()  { print('<span class="term-mu">nice try.</span> aquí no hay root, solo buen código.'); },
    ls()    { print('<span class="term-mu">proyectos/  stack/  servicios/  contacto/  README.md</span>'); },
  };

  termForm.addEventListener('submit', e => {
    e.preventDefault();
    const raw = termInput.value.trim();
    const cmd = raw.toLowerCase();
    print(`<span class="term-pr">visitante@samuel:~$</span> ${raw || ''}`);
    if (!raw) { termInput.value = ''; return; }
    if (cmds[cmd]) cmds[cmd]();
    else print(`<span class="term-mu">comando no encontrado:</span> ${raw} <span class="term-mu">— escribe</span> <span class="term-am">help</span>`);
    gap();
    termInput.value = '';
  });

});
