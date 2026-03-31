/* =============================================
   RAYAN MAOUCHE — PORTFOLIO
   main.js
   ============================================= */

/* ────────────────────────────────────────────
   1. SCROLL REVEAL
   ──────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 90);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ────────────────────────────────────────────
   2. ACTIVE NAV LINK ON SCROLL
   ──────────────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 220) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();


/* ────────────────────────────────────────────
   3. MOBILE BURGER MENU
   ──────────────────────────────────────────── */
const burger   = document.getElementById('navBurger');
const navMenu  = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('mobile-open');
  burger.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('mobile-open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  });
});


/* ────────────────────────────────────────────
   4. RIPPLE EFFECT ON BUTTONS
   ──────────────────────────────────────────── */
function addRipple(e) {
  const btn    = e.currentTarget;
  const rect   = btn.getBoundingClientRect();
  const x      = e.clientX - rect.left;
  const y      = e.clientY - rect.top;

  // create ripple span
  const ripple = document.createElement('span');
  ripple.style.cssText = `
    position: absolute;
    border-radius: 50%;
    background: rgba(255,255,255,0.25);
    width: 10px; height: 10px;
    left: ${x - 5}px; top: ${y - 5}px;
    transform: scale(0);
    animation: rippleAnim 0.55s ease forwards;
    pointer-events: none;
  `;

  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

// Inject ripple keyframes once
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(30); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);


/* ────────────────────────────────────────────
   5. HERO BUTTON ACTIONS
   ──────────────────────────────────────────── */

/* ── Bouton "Voir mes projets" → scroll smooth ── */
const btnProjects = document.getElementById('btnProjects');
if (btnProjects) {
  btnProjects.addEventListener('click', (e) => {
    addRipple(e);
    setTimeout(() => {
      document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  });
}

/* ── Bouton "Me contacter" → ouvre Gmail compose ── */
const btnContact = document.getElementById('btnContact');
if (btnContact) {
  btnContact.addEventListener('click', (e) => {
    addRipple(e);
    setTimeout(() => {
      const gmailUrl =
        'https://mail.google.com/mail/?view=cm&fs=1&to=rayanmaouche275@gmail.com'
        + '&su=Contact%20depuis%20ton%20portfolio'
        + '&body=Bonjour%20Rayan%2C%0A%0A';
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    }, 150);
  });
}

/* ── Bouton "GitHub" → ouvre GitHub dans un nouvel onglet ── */
const btnGithub = document.getElementById('btnGithub');
if (btnGithub) {
  btnGithub.addEventListener('click', (e) => {
    addRipple(e);
    setTimeout(() => {
      window.open('https://github.com/raayaanee', '_blank', 'noopener,noreferrer');
    }, 150);
  });
}

/* ── Lien email dans Contact ── */
const contactEmailLink = document.getElementById('contactEmailLink');
if (contactEmailLink) {
  contactEmailLink.addEventListener('click', (e) => {
    e.preventDefault();
    const gmailUrl =
      'https://mail.google.com/mail/?view=cm&fs=1&to=rayanmaouche275@gmail.com'
      + '&su=Contact%20depuis%20ton%20portfolio';
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  });
}


/* ────────────────────────────────────────────
   6. FORMSPREE FORM SUBMISSION
   Réception de messages → rayanmaouche275@gmail.com
   ──────────────────────────────────────────── */
const contactForm  = document.getElementById('contactForm');
const submitBtn    = document.getElementById('submitBtn');
const submitText   = document.getElementById('submitText');
const submitLoader = document.getElementById('submitLoader');
const formSuccess  = document.getElementById('formSuccess');
const formError    = document.getElementById('formError');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    
    const action = contactForm.getAttribute('action');
    if (action.includes('VOTRE_FORM_ID')) {
      formError.textContent = '⚠️ Remplace "VOTRE_FORM_ID" par ton vrai ID Formspree dans index.html';
      formError.classList.remove('hidden');
      return;
    }

    submitBtn.disabled  = true;
    submitText.classList.add('hidden');
    submitLoader.classList.remove('hidden');
    formSuccess.classList.add('hidden');
    formError.classList.add('hidden');

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(action, {
        method:  'POST',
        body:    formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
       
        formSuccess.textContent = '✓ Message envoyé avec succès ! Je vous réponds très vite.';
        formSuccess.classList.remove('hidden');
        contactForm.reset();
      } else {
        const data = await response.json();
        const errorMsg = data?.errors?.map(e => e.message).join(', ')
          || 'Erreur inconnue. Réessayez.';
        formError.textContent = '✗ ' + errorMsg;
        formError.classList.remove('hidden');
      }
    } catch (err) {
      formError.textContent = '✗ Impossible d\'envoyer. Vérifiez votre connexion.';
      formError.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitText.classList.remove('hidden');
      submitLoader.classList.add('hidden');
    }
  });
}



const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
  navbar.style.padding = window.scrollY > 60
    ? '0.75rem 4rem'
    : '';
}, { passive: true });