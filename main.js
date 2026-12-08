/* =============================================
   MAIN.JS — WhatsApp Form & Scroll Reveal
   NeoCodes Launch
============================================= */

const WA_NUMBER = '919831756788';

// --- Contact form → WhatsApp ---
const form = document.getElementById('contactForm');

const packageParam = new URLSearchParams(window.location.search).get('package');
const packageSelect = document.getElementById('package');
if (packageSelect && packageParam) {
  const packageValues = {
    Launch: 'Launch — ₹2,999',
    Business: 'Business — ₹9,999 (Most Popular)',
    Custom: "Custom — Let's Talk"
  };
  packageSelect.value = packageValues[packageParam] || '';
}

document.querySelectorAll('[data-package]').forEach((link) => {
  link.addEventListener('click', () => {
    const packageSelect = document.getElementById('package');
    if (packageSelect) packageSelect.value = link.dataset.package;
  });
});

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const pkg = document.getElementById('package').value;
    const requirement = document.getElementById('message').value.trim();

    if (!name || !email || !phone || !requirement) {
      alert('Please fill in your name, email, phone number and requirement description.');
      return;
    }

    const text =
`Hi NeoCodes Launch! 👋

Name: ${name}
Email: ${email}
Phone: ${phone}
Package: ${pkg || 'Not selected yet'}
Requirement: ${requirement}`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  });
}

// --- Scroll reveal ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.style.opacity = '1';
      el.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

function setupReveal(selector) {
  document.querySelectorAll(selector).forEach((el, i) => {
    const siblings = el.parentElement ? el.parentElement.querySelectorAll(selector) : [el];
    const localIndex = Array.from(siblings).indexOf(el);
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${localIndex * 0.08}s, transform 0.5s ease ${localIndex * 0.08}s`;
    observer.observe(el);
  });
}

setupReveal('.why-card');
setupReveal('.demo-card');
setupReveal('.step');

['.about-section .section-heading', '.about-body', '.tech-badges'].forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s';
    observer.observe(el);
  });
});

function animateCounters() {
  const stats = document.querySelectorAll('.stat-val');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const raw = el.textContent.trim();
      const num = parseInt(raw.replace(/[^0-9]/g, ''));
      const prefix = raw.match(/^[^0-9]*/)[0];
      const suffix = raw.match(/[^0-9]*$/)[0];
      let start = 0;
      const duration = 1500;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = prefix + Math.floor(eased * num).toLocaleString('en-IN') + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  stats.forEach(s => counterObserver.observe(s));
}
animateCounters();

const typewriterEl = document.getElementById('typewriter-text');
if (typewriterEl) {
  const words = ['Shops','Clinics','Salons','Restaurants','NGOs','Gyms','Photographers','CA Firms'];
  let wi = 0, ci = 0, deleting = false;
  function type() {
    const word = words[wi];
    typewriterEl.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    if (!deleting && ci > word.length) { deleting = true; setTimeout(type, 1200); return; }
    if (deleting && ci < 0) { deleting = false; wi = (wi + 1) % words.length; ci = 0; setTimeout(type, 300); return; }
    setTimeout(type, deleting ? 60 : 100);
  }
  type();
}

const breakdownCard = document.getElementById('breakdownCard');
if (breakdownCard) {
  const breakdowns = {
    Launch: { name: 'Launch', price: '₹2,999', scope: '1 page', timeline: '3–5 days', payment: '50% advance', action: 'Choose Launch', package: 'Launch' },
    Business: { name: 'Business', price: '₹9,999', scope: 'Up to 5 pages', timeline: '7–10 days', payment: '50% advance', action: 'Choose Business', package: 'Business' },
    Custom: { name: 'Custom', price: 'From ₹19,999', scope: 'Custom scope', timeline: '3–6 weeks', payment: '50 / 30 / 20%', action: 'Let’s Talk', package: 'Custom' }
  };

  const updateBreakdown = (packageName) => {
    const item = breakdowns[packageName];
    if (!item) return;
    document.getElementById('breakdownName').textContent = item.name;
    document.getElementById('breakdownPrice').textContent = item.price;
    document.getElementById('breakdownScope').textContent = item.scope;
    document.getElementById('breakdownTimeline').textContent = item.timeline;
    document.getElementById('breakdownPayment').textContent = item.payment;
    document.getElementById('breakdownAction').textContent = item.action;
    document.getElementById('breakdownAction').href = `index.html?package=${item.package}#contact`;
    document.querySelectorAll('.package-switcher a').forEach((link) => {
      link.classList.toggle('active', link.dataset.package === packageName);
    });
  };

  const detailSections = Array.from(document.querySelectorAll('.package-details-list section'));
  const updateFromScroll = () => {
    const marker = window.scrollY + window.innerHeight * 0.35;
    let active = detailSections[0];
    detailSections.forEach((section) => {
      if (section.offsetTop <= marker) active = section;
    });
    const packageName = active.id.replace('-details', '').replace(/^./, (letter) => letter.toUpperCase());
    updateBreakdown(packageName);
  };
  window.addEventListener('scroll', updateFromScroll, { passive: true });
  updateFromScroll();
}

const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
  });
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('active');
    });
  });
}

const codeBg = document.getElementById('heroCodeBg');
if (codeBg) {
  const snippets = ['<section>','display: flex;','.container {}','margin: 0 auto;','font-size: 1rem;','</div>','border-radius: 8px;','position: relative;','@media (max-width:','const observer =','grid-template-columns:','transition: all 0.3s;'];
  snippets.forEach((s, i) => {
    const el = document.createElement('span');
    el.className = 'code-snippet';
    el.textContent = s;
    el.style.left = (5 + Math.random() * 90) + '%';
    el.style.animationDuration = (12 + Math.random() * 18) + 's';
    el.style.animationDelay = (Math.random() * 10) + 's';
    codeBg.appendChild(el);
  });
}

const heroCursor = document.getElementById('heroCursor');
if (heroCursor) {
  document.addEventListener('mousemove', (event) => {
    heroCursor.style.left = `${event.clientX}px`;
    heroCursor.style.top = `${event.clientY}px`;
    heroCursor.style.opacity = '1';
  });
  document.addEventListener('mouseleave', () => {
    heroCursor.style.opacity = '0';
  });
  document.addEventListener('mouseout', (event) => {
    if (!event.relatedTarget) {
      heroCursor.style.opacity = '0';
    }
  });
}
