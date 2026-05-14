/* =====================================================
   THE DARK ROOM — Awwwards-Level Scroll Animations
   Stack: Lenis (smooth scroll) + GSAP + ScrollTrigger
   ===================================================== */

// Wait for DOM + fonts to be ready
document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────
     1. LENIS — Buttery Smooth Scroll
  ───────────────────────────────────────── */
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    smoothTouch: false,
    touchMultiplier: 2,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Sync GSAP ScrollTrigger with Lenis
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);


  /* ─────────────────────────────────────────
     2. CUSTOM CURSOR
  ───────────────────────────────────────── */
  const cursor = document.createElement('div');
  const cursorDot = document.createElement('div');
  cursor.id = 'custom-cursor';
  cursorDot.id = 'custom-cursor-dot';
  document.body.appendChild(cursor);
  document.body.appendChild(cursorDot);

  const cursorStyle = document.createElement('style');
  cursorStyle.textContent = `
    * { cursor: none !important; }
    #custom-cursor {
      position: fixed; top: 0; left: 0;
      width: 36px; height: 36px;
      border: 1px solid rgba(255,255,255,0.6);
      border-radius: 50%;
      pointer-events: none;
      z-index: 99999;
      transform: translate(-50%, -50%);
      transition: width 0.35s ease, height 0.35s ease, border-color 0.35s ease, background 0.35s ease;
      mix-blend-mode: difference;
    }
    #custom-cursor-dot {
      position: fixed; top: 0; left: 0;
      width: 6px; height: 6px;
      background: #ffffff;
      border-radius: 50%;
      pointer-events: none;
      z-index: 99999;
      transform: translate(-50%, -50%);
    }
    #custom-cursor.is-hovering {
      width: 64px; height: 64px;
      background: rgba(255,255,255,0.08);
      border-color: rgba(255,255,255,1);
    }
    #custom-cursor.is-clicking {
      width: 24px; height: 24px;
    }
  `;
  document.head.appendChild(cursorStyle);

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.05, ease: 'none' });
  });

  // Smooth lag on the ring
  gsap.ticker.add(() => {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    gsap.set(cursor, { x: curX, y: curY });
  });

  // Hover state
  document.querySelectorAll('a, button, [data-cursor-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
  });
  document.addEventListener('mousedown', () => cursor.classList.add('is-clicking'));
  document.addEventListener('mouseup', () => cursor.classList.remove('is-clicking'));


  /* ─────────────────────────────────────────
     3. PAGE LOAD — GSAP Timeline Intro
  ───────────────────────────────────────── */
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Page fade-in overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position:fixed;inset:0;background:#000;z-index:9998;pointer-events:none;
  `;
  document.body.appendChild(overlay);
  tl.to(overlay, { opacity: 0, duration: 1, delay: 0.1, onComplete: () => overlay.remove() });

  // Hero title — split lines & stagger
  const heroTitles = document.querySelectorAll('.gsap-hero-title');
  if (heroTitles.length) {
    // Split into individual chars for dramatic reveal
    heroTitles.forEach(el => {
      const text = el.innerHTML;
      const wrapped = text.split('').map(char =>
        char === ' ' ? ' ' : `<span class="gsap-char" style="display:inline-block;overflow:hidden"><span class="gsap-char-inner" style="display:inline-block">${char}</span></span>`
      ).join('');
      el.innerHTML = wrapped;
    });

    tl.fromTo('.gsap-hero-title .gsap-char-inner',
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.015, ease: 'power4.out' },
      '-=0.6'
    );
  }

  // Hero subtitle / description
  if (document.querySelector('.gsap-hero-desc')) {
    tl.fromTo('.gsap-hero-desc',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' },
      '-=0.7'
    );
  }

  // Hero buttons
  if (document.querySelector('.gsap-hero-btn')) {
    tl.fromTo('.gsap-hero-btn',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out' },
      '-=0.5'
    );
  }

  // Nav bar slide in
  tl.fromTo('header',
    { y: -80, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
    0.2
  );


  /* ─────────────────────────────────────────
     4. SCROLL REVEALS — Generic .gsap-reveal-up
  ───────────────────────────────────────── */
  gsap.utils.toArray('.gsap-reveal-up').forEach((el, i) => {
    gsap.fromTo(el,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        delay: (i % 3) * 0.08, // stagger within rows
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });


  /* ─────────────────────────────────────────
     5. PARALLAX — .gsap-parallax
  ───────────────────────────────────────── */
  gsap.utils.toArray('.gsap-parallax').forEach(el => {
    const depth = el.dataset.parallaxDepth || 0.2;
    gsap.fromTo(el,
      { yPercent: -10 * depth * 10 },
      {
        yPercent: 10 * depth * 10,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') || el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      }
    );
  });


  /* ─────────────────────────────────────────
     6. HORIZONTAL MARQUEE — .gsap-marquee
  ───────────────────────────────────────── */
  const marquees = document.querySelectorAll('.gsap-marquee-inner');
  marquees.forEach(el => {
    const clone = el.cloneNode(true);
    el.parentElement.appendChild(clone);
    gsap.to([el, clone], {
      xPercent: -50,
      repeat: -1,
      duration: 22,
      ease: 'none',
    });
  });


  /* ─────────────────────────────────────────
     7. SECTION HEADING — Slide-in line
  ───────────────────────────────────────── */
  gsap.utils.toArray('.gsap-section-heading').forEach(el => {
    gsap.fromTo(el,
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
        }
      }
    );
  });


  /* ─────────────────────────────────────────
     8. STATS COUNTER — .gsap-counter
  ───────────────────────────────────────── */
  gsap.utils.toArray('.gsap-counter').forEach(el => {
    const target = parseFloat(el.textContent);
    const suffix = el.textContent.replace(/[0-9.]/g, '');
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = (Number.isInteger(target)
              ? Math.round(obj.val)
              : obj.val.toFixed(1)) + suffix;
          }
        });
      }
    });
  });


  /* ─────────────────────────────────────────
     9. IMAGE REVEAL — Clipping wipe
  ───────────────────────────────────────── */
  gsap.utils.toArray('.gsap-img-reveal').forEach(el => {
    gsap.fromTo(el,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.2,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  });


  /* ─────────────────────────────────────────
     10. FOOTER — Stagger links
  ───────────────────────────────────────── */
  gsap.fromTo('footer a',
    { y: 15, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.06,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: 'footer',
        start: 'top 95%',
        toggleActions: 'play none none none',
      }
    }
  );

});
