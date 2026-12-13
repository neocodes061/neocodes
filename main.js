/* =============================================
   MAIN.JS — WhatsApp Form & Scroll Reveal
   NeoCodes Launch
============================================= */

const pricingConfig = window.PRICING_CONFIG;
const currency = pricingConfig.currency;
const formatPrice = (amount) => `${currency}${amount.toLocaleString('en-IN')}`;

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

function createWhatsAppUrl(message) {
  return `https://wa.me/${pricingConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function renderPricingCards() {
  const container = document.getElementById('pricingCards');
  if (!container || !pricingConfig) return;

  container.replaceChildren();
  pricingConfig.packages.forEach((pkg) => {
    const card = document.createElement('article');
    card.className = `pricing-card${pkg.popular ? ' featured' : ''}`;
    if (pkg.badge) card.append(createTextElement('div', 'badge', pkg.badge));
    const packageHeading = createTextElement(
      container.closest('.pricing-section') ? 'h3' : 'h2',
      'tier-name',
      pkg.name
    );
    card.append(
      packageHeading,
      createTextElement('p', 'package-best', pkg.tagline)
    );

    const price = document.createElement('div');
    price.className = 'price';
    const original = document.createElement('s');
    original.className = 'original-price';
    original.textContent = formatPrice(pkg.originalPrice);
    price.append(original, document.createTextNode(' '),
      createTextElement('strong', 'offer-price', formatPrice(pkg.offerPrice)));
    card.append(price, createTextElement('div', 'price-note', `One-time · Delivery in ${pkg.deliveryDays}`));
    card.append(createTextElement('div', 'price-divider'));

    const features = document.createElement('ul');
    features.className = 'feature-list';
    pkg.features.forEach((feature) => features.append(createTextElement('li', '', feature)));
    card.append(features);

    if (pkg.excluded?.length) {
      const excluded = document.createElement('ul');
      excluded.className = 'feature-list excluded-list';
      pkg.excluded.forEach((item) => excluded.append(createTextElement('li', '', item)));
      card.append(excluded);
    }

    const cta = createTextElement('a', 'btn-tier', pkg.ctaText);
    cta.href = createWhatsAppUrl(`Hi NeoCodes Launch! I’d like to claim the ${pkg.name} package at ${formatPrice(pkg.offerPrice)}.`);
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    card.append(cta);
    container.append(card);
  });
}
function setupPackageSelection() {
  const select = document.getElementById('package');
  if (!select || !pricingConfig) return;
  const notSureOption = select.querySelector('option[value="not_sure"]');
  select.replaceChildren(createTextElement('option', '', 'Select a tier'));
  select.firstElementChild.value = '';
  select.firstElementChild.disabled = true;
  select.firstElementChild.selected = true;
  pricingConfig.packages.forEach((pkg) => {
    const option = createTextElement('option', '', `${pkg.name} — ${formatPrice(pkg.offerPrice)}`);
    option.value = pkg.id;
    select.append(option);
  });
  if (notSureOption) select.append(notSureOption);

  const packageParam = new URLSearchParams(window.location.search).get('package');
  if (packageParam) {
    select.value = pricingConfig.packages.some((pkg) => pkg.id === packageParam) ? packageParam : '';
  }
}

renderPricingCards();
setupPackageSelection();

document.querySelectorAll('[data-starter-price]').forEach((element) => {
  const starter = pricingConfig?.packages.find((pkg) => pkg.id === 'starter');
  if (starter) element.textContent = formatPrice(starter.offerPrice);
});
// --- Contact form → WhatsApp ---
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const packageId = document.getElementById('package').value;
    const selectedPackage = pricingConfig?.packages.find((item) => item.id === packageId);
    const pkg = selectedPackage ? `${selectedPackage.name} — ${formatPrice(selectedPackage.offerPrice)}` : '';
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

    window.open(createWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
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
