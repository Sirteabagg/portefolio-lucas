/* ══════════════════════════════════════
   SETUP
══════════════════════════════════════ */
gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ══════════════════════════════════════
   NAV
══════════════════════════════════════ */
const nav       = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navMobile.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.nav-mobile__link').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navMobile.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
});


/* ══════════════════════════════════════
   REDUCED MOTION : affiche tout sans animation
══════════════════════════════════════ */
if (reducedMotion) {
  const clipImg  = document.querySelector('.clip__image');
  const wipeB    = document.querySelector('.wipe__layer--b');
  const seq2     = document.querySelector('.seq__frame--2');
  const seq3     = document.querySelector('.seq__frame--3');

  if (clipImg) clipImg.style.clipPath = 'none';
  if (wipeB)   wipeB.style.clipPath   = 'none';
  if (seq2)    seq2.style.opacity     = '1';
  if (seq3)    seq3.style.opacity     = '1';
}


/* ══════════════════════════════════════
   SCROLL ANIMATIONS — init après load
   (images must be sized for ScrollTrigger to calculate correctly)
══════════════════════════════════════ */
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
  if (!reducedMotion) initAnimations();
});


function initAnimations() {

  /* ────────────────────────────────────
     SCENE 1 — HERO
     Image : scale 1.0 → 1.08 pendant le scroll hors du viewport
     Titre : opacity 1 → 0 à partir de 30%
  ──────────────────────────────────── */
  gsap.to('.hero__media img', {
    scale: 1.08,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    },
  });

  gsap.to('.hero__content', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: '25% top',
      end: 'bottom top',
      scrub: 1.5,
    },
  });


  /* ────────────────────────────────────
     SCENE 2 — CLIP REVEAL
     Section 250vh | sticky 100vh | travel 150vh

     Texte : opacity 0 → 1 sur les 40 premiers % du travel
     Image : clip-path wipe horizontal gauche→droite sur tout le travel
  ──────────────────────────────────── */
  const clipTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.scene--clip',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.8,
    },
  });

  clipTl
    .fromTo('.clip__text',
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      0
    )
    .fromTo('.clip__image',
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', duration: 1.5, ease: 'power2.inOut' },
      0
    );


  /* ────────────────────────────────────
     SCENE 3 — WIPE VERTICAL
     Section 300vh | sticky 100vh | travel 200vh

     Image A : scale très léger (zoom out pendant que B arrive)
     Image B : clip-path inset top 100% → 0%, wipe vers le haut
     Caption A : opacity 1 → 0 après mi-parcours
  ──────────────────────────────────── */
  gsap.fromTo('.wipe__layer--b',
    { clipPath: 'inset(100% 0 0 0)' },
    {
      clipPath: 'inset(0% 0 0 0)',
      ease: 'none',
      scrollTrigger: {
        trigger: '.scene--wipe',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.4,
      },
    }
  );

  gsap.to('.wipe__layer--a img', {
    scale: 1.04,
    ease: 'none',
    scrollTrigger: {
      trigger: '.scene--wipe',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.4,
    },
  });

  gsap.to('.wipe__caption--a', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.scene--wipe',
      start: '50% bottom',
      end: '70% bottom',
      scrub: 1,
    },
  });


  /* ────────────────────────────────────
     SCENE 4 — INTERLUDE TEXT
     Fade in à l'approche, fade out en partant
  ──────────────────────────────────── */
  gsap.fromTo('.interlude__inner',
    { opacity: 0 },
    {
      opacity: 1,
      scrollTrigger: {
        trigger: '.scene--interlude',
        start: 'top 75%',
        end: 'center center',
        scrub: 1.2,
      },
    }
  );

  gsap.to('.interlude__inner', {
    opacity: 0,
    scrollTrigger: {
      trigger: '.scene--interlude',
      start: 'center center',
      end: 'bottom 25%',
      scrub: 1.2,
    },
  });


  /* ────────────────────────────────────
     SCENE 5 — SÉQUENCE ÉPINGLÉE
     Section 400vh | sticky 100vh | travel 300vh

     Timeline avec scrub : 3 images crossfadent au tiers du travel chacune.
     Total timeline = 3.0 (1 unité ≈ 100vh de scroll).
     Crossfade 1→2 à t=0.85 (~1/3), crossfade 2→3 à t=1.85 (~2/3).
  ──────────────────────────────────── */
  const seqTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.scene--seq',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.6,
    },
  });

  seqTl
    .to('.seq__frame--1', { opacity: 0, duration: 0.35 }, 0.85)
    .to('.seq__frame--2', { opacity: 1, duration: 0.35 }, 0.85)
    .to('.seq__frame--2', { opacity: 0, duration: 0.35 }, 1.85)
    .to('.seq__frame--3', { opacity: 1, duration: 0.35 }, 1.85)
    .to({}, { duration: 0.1 }, 2.9);  /* force total ≈ 3.0 */


  /* ────────────────────────────────────
     SCENE 6 — SPLIT (entrée latérale douce)
  ──────────────────────────────────── */
  gsap.fromTo('.split__col--left',
    { opacity: 0, x: -24 },
    {
      opacity: 1, x: 0,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.scene--split',
        start: 'top 85%',
        end: 'top 25%',
        scrub: 1.2,
      },
    }
  );

  gsap.fromTo('.split__col--right',
    { opacity: 0, x: 24 },
    {
      opacity: 1, x: 0,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.scene--split',
        start: 'top 85%',
        end: 'top 25%',
        scrub: 1.2,
      },
    }
  );

  gsap.fromTo('.split__about',
    { opacity: 0 },
    {
      opacity: 1,
      scrollTrigger: {
        trigger: '.scene--split',
        start: 'top 50%',
        end: 'top 10%',
        scrub: 1,
      },
    }
  );


  /* ────────────────────────────────────
     SCENE 7 — CLASSIQUE
     Section 200vh | sticky 100vh | travel 100vh
     Très léger scale sur l'image (parallax doux)
     Titre fade in à l'entrée
  ──────────────────────────────────── */
  gsap.fromTo('.classic__media img',
    { scale: 1.0 },
    {
      scale: 1.05,
      ease: 'none',
      scrollTrigger: {
        trigger: '.scene--classic',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
      },
    }
  );

  gsap.fromTo('.classic__text',
    { opacity: 0 },
    {
      opacity: 1,
      scrollTrigger: {
        trigger: '.scene--classic',
        start: 'top 60%',
        end: 'top 20%',
        scrub: 1,
      },
    }
  );


  /* ────────────────────────────────────
     CONTACT — fade in
  ──────────────────────────────────── */
  gsap.fromTo('.contact__inner',
    { opacity: 0 },
    {
      opacity: 1,
      scrollTrigger: {
        trigger: '.contact',
        start: 'top 70%',
        end: 'top 25%',
        scrub: 1,
      },
    }
  );

}


/* ══════════════════════════════════════
   LIGHTBOX
   Clic sur n'importe quelle image de scène → plein écran
══════════════════════════════════════ */
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* Attach to scene images */
const lightboxTargets = [
  '.wipe__layer img',
  '.seq__frame img',
  '.split__col img',
  '.classic__media img',
];

lightboxTargets.forEach(sel => {
  document.querySelectorAll(sel).forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
});

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
});
