/* ═══════════════════════════════════════════════
   PORTFÓLIO MARIAH ABREU — JAVASCRIPT
═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── CUSTOM CURSOR ──
  const cursor = document.getElementById('cursor');
  if (cursor) {
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .proj-card, .clink-item, .hskill-card, .soft-item').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('big'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
    });
    document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
    document.addEventListener('mouseenter', () => cursor.style.opacity = '1');
  }

  // ── NAVBAR SCROLL ──
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ── MOBILE TOGGLE ──
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      const [s1, s2] = toggle.querySelectorAll('span');
      if (open) {
        s1.style.transform = 'rotate(45deg) translate(4.5px, 4.5px)';
        s2.style.transform = 'rotate(-45deg) translate(4.5px, -4.5px)';
      } else {
        s1.style.transform = s2.style.transform = '';
      }
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.querySelectorAll('span').forEach(s => s.style.transform = '');
      });
    });
  }

  // ── REVEAL ON SCROLL ──
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const ro = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        // stagger siblings
        const parent = entry.target.parentElement;
        const sibs   = parent ? [...parent.querySelectorAll('.reveal')] : [];
        const idx    = sibs.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), Math.min(idx * 90, 360));
        ro.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    reveals.forEach(el => ro.observe(el));
  }

  // ── COUNTER ──
  document.querySelectorAll('.stat-n').forEach(el => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      const target = parseInt(el.dataset.target);
      const start  = performance.now();
      const dur    = 1600;
      const tick   = now => {
        const p = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(ease * target);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    }, { threshold: 0.5 });
    io.observe(el);
  });

  // ── SKILL BARS ──
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setTimeout(() => bar.style.width = bar.dataset.w + '%', 150);
      io.unobserve(bar);
    }, { threshold: 0.4 });
    io.observe(bar);
  });

  // ── PROJECT FILTER ──
  const fbtns = document.querySelectorAll('.fbtn');
  const projs = document.querySelectorAll('.full-proj');
  if (fbtns.length && projs.length) {
    fbtns.forEach(btn => {
      btn.addEventListener('click', () => {
        fbtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.f;
        projs.forEach(p => {
          const match = f === 'all' || (p.dataset.cat || '').includes(f);
          p.style.opacity         = match ? '1' : '0.2';
          p.style.pointerEvents   = match ? 'auto' : 'none';
        });
      });
    });
  }

  // ── CONTACT FORM ──
  const form    = document.getElementById('contactForm');
  const formOk  = document.getElementById('formOk');
  const sbtn    = document.getElementById('submitBtn');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name    = form.name.value.trim();
      const email   = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        [form.name, form.email, form.message].forEach(f => {
          if (!f.value.trim()) {
            f.style.borderColor = '#c0392b';
            f.animate([
              { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' },
              { transform: 'translateX(-3px)' }, { transform: 'translateX(3px)' },
              { transform: 'translateX(0)' }
            ], { duration: 280 });
            setTimeout(() => f.style.borderColor = '', 1400);
          }
        });
        return;
      }
      sbtn.disabled = true;
      sbtn.querySelector('.sbtn-text').textContent = 'Enviando...';
      sbtn.style.opacity = '0.7';
      setTimeout(() => {
        form.reset();
        sbtn.disabled = false;
        sbtn.querySelector('.sbtn-text').textContent = 'Enviar Mensagem';
        sbtn.style.opacity = '1';
        if (formOk) {
          formOk.classList.add('show');
          setTimeout(() => formOk.classList.remove('show'), 5000);
        }
      }, 1400);
    });
  }

  // ── PAGE FADE IN ──
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.35s ease';
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.style.opacity = '1'));

});
