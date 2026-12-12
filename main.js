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
    card.append(
      createTextElement('div', 'tier-name', pkg.name),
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

    if (pkg.optionalAddonsNote) {
      card.append(createTextElement('p', 'optional-addons-note', pkg.optionalAddonsNote));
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
  const legacyIds = { Launch: 'starter', Business: 'growth', Custom: 'custom' };
  if (packageParam) {
    const packageId = legacyIds[packageParam] || packageParam;
    select.value = pricingConfig.packages.some((pkg) => pkg.id === packageId) ? packageId : '';
  }
}

function renderPricingDetailPage() {
  const switcher = document.getElementById('packageSwitcher');
  const detailList = document.getElementById('packageDetailsList');
  const card = document.getElementById('breakdownCard');
  if (!switcher || !detailList || !card || !pricingConfig) return;

  switcher.replaceChildren();
  detailList.replaceChildren();
  pricingConfig.packages.forEach((pkg, index) => {
    const link = document.createElement('a');
    link.href = `#${pkg.id}-details`;
    link.dataset.package = pkg.id;
    if (index === 0) link.classList.add('active');
    const packageName = createTextElement('span', '', pkg.name);
    if (pkg.popular) packageName.append(createTextElement('em', '', 'Popular'));
    link.append(packageName,
      createTextElement('strong', '', formatPrice(pkg.offerPrice)),
      createTextElement('small', '', `Delivery · ${pkg.deliveryDays}`));
    switcher.append(link);

    const section = document.createElement('section');
    section.id = `${pkg.id}-details`;
    const heading = document.createElement('div');
    heading.className = 'detail-heading';
    const headingCopy = document.createElement('div');
    headingCopy.append(createTextElement('div', 'section-tag', pkg.name),
      createTextElement('h2', '', pkg.tagline));
    const price = document.createElement('strong');
    price.append(createTextElement('s', 'detail-original-price', formatPrice(pkg.originalPrice)),
      document.createTextNode(' '), document.createTextNode(formatPrice(pkg.offerPrice)));
    heading.append(headingCopy, price);
    section.append(heading);

    const columns = document.createElement('div');
    columns.className = 'detail-columns';
    const included = document.createElement('div');
    included.append(createTextElement('h3', '', 'What you get'));
    const featureList = document.createElement('ul');
    pkg.features.forEach((feature) => featureList.append(createTextElement('li', '', feature)));
    included.append(featureList);
    const excluded = document.createElement('div');
    excluded.append(createTextElement('h3', '', pkg.excluded?.length ? 'Not included' : 'Delivery'));
    const excludedList = document.createElement('ul');
    (pkg.excluded?.length ? pkg.excluded : [`Estimated delivery: ${pkg.deliveryDays}`])
      .forEach((feature) => excludedList.append(createTextElement('li', '', feature)));
    excluded.append(excludedList);
    columns.append(included, excluded);
    section.append(columns);
    if (pkg.optionalAddonsNote) {
      section.append(createTextElement('p', 'detail-note', pkg.optionalAddonsNote));
    }
    detailList.append(section);
  });

  const customLink = document.createElement('a');
  customLink.href = '#lets-talk';
  customLink.className = 'package-custom-link';
  customLink.textContent = 'Need a custom build? Create a live estimate →';
  switcher.append(customLink);

  const updateBreakdown = (pkg) => {
    document.getElementById('breakdownName').textContent = pkg.name;
    document.getElementById('breakdownPrice').textContent = formatPrice(pkg.offerPrice);
    document.getElementById('breakdownScope').textContent = pkg.tagline;
    document.getElementById('breakdownTimeline').textContent = pkg.deliveryDays;
    document.querySelectorAll('.package-switcher [data-package]').forEach((link) => {
      link.classList.toggle('active', link.dataset.package === pkg.id);
    });
    const action = document.getElementById('breakdownAction');
    action.href = createWhatsAppUrl(`Hi NeoCodes Launch! I’m interested in the ${pkg.name} package at ${formatPrice(pkg.offerPrice)}.`);
    action.target = '_blank';
    action.rel = 'noopener noreferrer';
    action.textContent = pkg.ctaText;
  };

  const sections = Array.from(detailList.querySelectorAll('section'));
  const updateFromScroll = () => {
    const marker = window.scrollY + window.innerHeight * 0.35;
    const active = sections.reduce((current, section) =>
      section.offsetTop <= marker ? section : current, sections[0]);
    if (active) {
      updateBreakdown(pricingConfig.packages.find((pkg) => `${pkg.id}-details` === active.id));
    }
  };
  switcher.querySelectorAll('[data-package]').forEach((link) => {
    link.addEventListener('click', () => {
      const pkg = pricingConfig.packages.find((item) => item.id === link.dataset.package);
      if (pkg) updateBreakdown(pkg);
    });
  });
  window.addEventListener('scroll', updateFromScroll, { passive: true });
  updateBreakdown(pricingConfig.packages[0]);
  updateFromScroll();
}

renderPricingCards();
setupPackageSelection();
renderPricingDetailPage();

document.querySelectorAll('[data-starter-price]').forEach((element) => {
  const starter = pricingConfig?.packages.find((pkg) => pkg.id === 'starter');
  if (starter) element.textContent = formatPrice(starter.offerPrice);
});
document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
  link.href = createWhatsAppUrl('Hi, I’m interested in a website for my business.');
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});

const stickyEnquiry = document.querySelector('.sticky-wa');
const siteFooter = document.querySelector('footer');
if (stickyEnquiry && siteFooter) {
  const footerObserver = new IntersectionObserver(([entry]) => {
    stickyEnquiry.classList.toggle('is-hidden', entry.isIntersecting);
    document.body.classList.toggle('has-sticky-enquiry', !entry.isIntersecting);
  });
  footerObserver.observe(siteFooter);
}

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
