const menuButton = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

if (menuButton && mobileNav) {
  const closeMenu = () => {
    menuButton.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('active');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.classList.toggle('active', !isOpen);
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    mobileNav.classList.toggle('active', !isOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const siteCursor = document.createElement('div');
siteCursor.className = 'site-cursor';
siteCursor.setAttribute('aria-hidden', 'true');
document.body.append(siteCursor);

const heroSection = document.querySelector('.hero');
document.addEventListener('pointermove', (event) => {
  const pointerTarget = event.target instanceof Element ? event.target : null;
  const isOverHero = Boolean(heroSection?.contains(pointerTarget));
  const isOverHeroText = Boolean(pointerTarget?.closest(
    '.hero-content h1, .hero-content p, .hero-eyebrow, .hero-actions, .hero-stats'
  ));
  const isOverLightSection = Boolean(pointerTarget?.closest('.light-section'));

  siteCursor.style.left = `${event.clientX}px`;
  siteCursor.style.top = `${event.clientY}px`;
  siteCursor.style.opacity = '1';
  siteCursor.classList.toggle('is-light', isOverLightSection);
  siteCursor.classList.toggle('is-glowing', isOverHero && !isOverHeroText);
});

document.addEventListener('pointerleave', () => {
  siteCursor.style.opacity = '0';
  siteCursor.classList.remove('is-glowing', 'is-light');
});

const createContactIcon = (name) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');

  const shapes = {
    whatsapp: [
      ['path', { d: 'M12 3.25a8.7 8.7 0 0 0-7.5 13.1L3.5 20.5l4.3-1.1A8.7 8.7 0 1 0 12 3.25Z' }],
      ['path', { d: 'M9 8.5c.3-.5.6-.5.9-.5.2 0 .4 0 .6.4l.8 1.7c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.4.7 1.4 1.7 2.2 2.1.3.2.5.2.7-.1l.8-.9c.2-.2.4-.3.7-.2l1.6.8c.3.2.4.3.4.5 0 .3-.2.8-.5 1.1-.4.4-1 .6-1.6.5-1.3-.2-2.7-1-3.9-2.1s-2.1-2.5-2.3-3.7c-.1-.6.1-1.3.5-1.7Z' }]
    ],
    instagram: [
      ['rect', { x: '3', y: '3', width: '18', height: '18', rx: '5' }],
      ['circle', { cx: '12', cy: '12', r: '4' }],
      ['circle', { class: 'icon-dot', cx: '17.5', cy: '6.5', r: '.7' }]
    ],
    email: [
      ['rect', { x: '3', y: '5', width: '18', height: '14', rx: '2' }],
      ['path', { d: 'm4 7 8 6 8-6' }]
    ]
  };

  shapes[name].forEach(([tagName, attributes]) => {
    const shape = document.createElementNS('http://www.w3.org/2000/svg', tagName);
    Object.entries(attributes).forEach(([key, value]) => shape.setAttribute(key, value));
    svg.append(shape);
  });
  return svg;
};

const contactMenu = document.createElement('details');
contactMenu.className = 'floating-contact';
contactMenu.innerHTML = `
  <summary aria-label="Open contact options" title="Contact options"></summary>
  <div class="floating-contact-links" aria-label="Contact options"></div>
`;
contactMenu.querySelector('summary').append(createContactIcon('whatsapp'));
const contactDestinations = [
  { name: 'WhatsApp', href: 'https://wa.me/916292109200', icon: 'whatsapp', external: true },
  { name: 'Instagram', href: 'https://www.instagram.com/neocodes06/', icon: 'instagram', external: true },
  { name: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=neocodeslaunch%40gmail.com', icon: 'email' }
];

contactDestinations.forEach(({ name, href, icon, external }) => {
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('aria-label', name);
  link.title = name;
  if (external) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.append(createContactIcon(icon));
  contactMenu.querySelector('.floating-contact-links').append(link);
});
document.body.append(contactMenu);

const contactSection = document.querySelector('.contact-section');
const siteFooter = document.querySelector('footer');
if (contactSection || siteFooter) {
  const visibleSections = new Set();
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });
    contactMenu.classList.toggle('is-hidden', visibleSections.size > 0);
  });
  if (contactSection) contactObserver.observe(contactSection);
  if (siteFooter) contactObserver.observe(siteFooter);
}

const analyticsId = 'G-45PWW00B7Z';
const consentKey = 'neocodes-analytics-consent';
const analyticsDisabledFlag = `ga-disable-${analyticsId}`;
const deniedConsent = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
};
const grantedConsent = {
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
};

window[analyticsDisabledFlag] = true;

const cookieBanner = document.createElement('section');
cookieBanner.className = 'cookie-banner';
cookieBanner.setAttribute('role', 'region');
cookieBanner.setAttribute('aria-label', 'Cookie consent');
cookieBanner.hidden = true;

const cookieMessage = document.createElement('p');
cookieMessage.append(
  document.createTextNode('This site uses Google Analytics cookies to understand site visits. Analytics stays off unless you accept. '),
  Object.assign(document.createElement('a'), { href: 'privacy.html', textContent: 'Read the Privacy Policy.' })
);

const cookieActions = document.createElement('div');
cookieActions.className = 'cookie-actions';

const acceptCookies = document.createElement('button');
acceptCookies.type = 'button';
acceptCookies.className = 'cookie-accept';
acceptCookies.textContent = 'Accept analytics';

const rejectCookies = document.createElement('button');
rejectCookies.type = 'button';
rejectCookies.className = 'cookie-reject';
rejectCookies.textContent = 'Reject analytics';

cookieActions.append(acceptCookies, rejectCookies);
cookieBanner.append(cookieMessage, cookieActions);
document.body.append(cookieBanner);

const readConsent = () => {
  try {
    return window.localStorage.getItem(consentKey);
  } catch (error) {
    console.error('Unable to read the saved cookie choice:', error);
    return null;
  }
};

const saveConsent = (choice) => {
  try {
    window.localStorage.setItem(consentKey, choice);
  } catch (error) {
    console.error('Unable to save the cookie choice:', error);
  }
};

const clearAnalyticsCookies = () => {
  const hostnameParts = window.location.hostname.split('.');
  const domains = hostnameParts.slice(0, -1).map((_, index) =>
    `.${hostnameParts.slice(index).join('.')}`
  );

  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!/^_(ga|gid|gat)/.test(name)) return;
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}; SameSite=Lax`;
    });
  });
};

let analyticsLoaded = false;
const enableAnalytics = () => {
  if (analyticsLoaded) {
    window[analyticsDisabledFlag] = false;
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', grantedConsent);
    }
    return;
  }
  analyticsLoaded = true;
  window[analyticsDisabledFlag] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', deniedConsent);
  window.gtag('consent', 'update', grantedConsent);
  window.gtag('js', new Date());
  window.gtag('config', analyticsId);

  const analyticsScript = document.createElement('script');
  analyticsScript.async = true;
  analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
  document.head.append(analyticsScript);
};

const disableAnalytics = () => {
  window[analyticsDisabledFlag] = true;
  clearAnalyticsCookies();
};

const setConsent = (choice) => {
  saveConsent(choice);
  if (choice === 'accepted') {
    enableAnalytics();
  } else {
    disableAnalytics();
  }
  cookieBanner.hidden = true;
  document.body.classList.remove('has-cookie-banner');
};

acceptCookies.addEventListener('click', () => setConsent('accepted'));
rejectCookies.addEventListener('click', () => setConsent('rejected'));

document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
  button.addEventListener('click', () => {
    cookieBanner.hidden = false;
    document.body.classList.add('has-cookie-banner');
    rejectCookies.focus();
  });
});

const savedConsent = readConsent();
if (savedConsent === 'accepted') {
  enableAnalytics();
} else {
  disableAnalytics();
  cookieBanner.hidden = false;
  document.body.classList.add('has-cookie-banner');
}
