/* ==========================================================================
   0. ACADEMY CONFIGURATION (EDIT THIS OBJECT TO ADAPT TO ANY ACADEMY TYPE:
      DANCE, THEATRE, MUSIC, CODING, OR ACADEMIC TUITION)
   ========================================================================== */
const ACADEMY_CONFIG = {
  name: "AETHELGARD ACADEMY",
  badge: "EST. 2018 • PERFORMING ARTS & SCHOLARS",
  tagline: "Structured mentorship, small batch sizes, and disciplined practice across arts and academics.",
  copyrightYear: "2026",

  slides: [
    {
      tabLabel: "01 • Performing Arts",
      tabTitle: "Dance & Stage Movement",
      eyebrow: "Classical & Contemporary Studios",
      heading: "Expressive Technique Built Through Daily Practice",
      description: "Sprung wooden floors, acoustic mirrors, and graded choreography batches for beginners, youth ensembles, and pre-professional performers.",
      ctaText: "Explore Programs",
      ctaHref: "#programs",
      image: "https://unsplash.com"
    },
    {
      tabLabel: "02 • Theatre & Speech",
      tabTitle: "Acting & Dramatic Arts",
      eyebrow: "Black-Box Rehearsal Room",
      heading: "Voice, Improvisation & Live Stage Production",
      description: "Weekend and evening theatre workshops focusing on script analysis, physical theatre, diction, and annual public showcase productions.",
      ctaText: "View Batch Timings",
      ctaHref: "#programs",
      image: "https://unsplash.com"
    },
    {
      tabLabel: "03 • Academic Tuition",
      tabTitle: "Foundation & Board Coaching",
      eyebrow: "Small-Group Mentorship",
      heading: "Concept Clarity & Personal Attention in Every Batch",
      description: "Capped 15-student classrooms for Mathematics, Sciences, and Languages with weekly diagnostic tests and one-on-one doubt clearing.",
      ctaText: "Campus & Hours",
      ctaHref: "#contact",
      image: "https://unsplash.com"
    }
  ],

  categories: [
    { id: "all", label: "All Programs" },
    { id: "dance", label: "Dance Studio" },
    { id: "theatre", label: "Theatre & Drama" },
    { id: "tuition", label: "Academic Tuition" }
  ],

  programs: [
    {
      category: "dance",
      level: "Beginner – Intermediate",
      fee: "₹2,400 / mo",
      title: "Contemporary & Jazz Movement",
      description: "Floorwork, rhythm drills, spatial awareness, and ensemble choreography taught in two 90-minute sessions weekly.",
      schedule: "Tue & Thu • 5:30 PM – 7:00 PM"
    },
    {
      category: "dance",
      level: "All Ages (8+)",
      fee: "₹2,200 / mo",
      title: "Indian Classical Foundation",
      description: "Tala discipline, footwork precision, abhinaya storytelling, and annual grade examination preparation.",
      schedule: "Sat & Sun • 10:00 AM – 11:30 AM"
    },
    {
      category: "theatre",
      level: "Youth & Adults",
      fee: "₹2,800 / mo",
      title: "Acting, Voice & Stagecraft",
      description: "Breath control, monologue work, scene study, and collaborative theatre-making culminating in a studio performance.",
      schedule: "Sat & Sun • 4:00 PM – 6:00 PM"
    },
    {
      category: "theatre",
      level: "Ages 7 – 14",
      fee: "₹1,900 / mo",
      title: "Junior Storytelling & Public Speaking",
      description: "Confidence-building drama games, expressive reading, and stage presence in a supportive group setting.",
      schedule: "Saturday • 11:30 AM – 1:30 PM"
    },
    {
      category: "tuition",
      level: "Classes IX – XII",
      fee: "₹3,200 / mo",
      title: "Mathematics & Physics Core Batch",
      description: "Concept-first board and competitive foundation classes capped at 15 learners with weekly written assessments.",
      schedule: "Mon, Wed & Fri • 6:00 PM – 7:30 PM"
    },
    {
      category: "tuition",
      level: "Classes VI – X",
      fee: "₹2,500 / mo",
      title: "English Literature & Writing Lab",
      description: "Close reading, grammar mastery, structured essay writing, and personalized feedback on every assignment.",
      schedule: "Tue & Thu • 4:30 PM – 6:00 PM"
    }
  ],

  reviews: [
    {
      quote: "The faculty treat every student with genuine patience and structure. My daughter's stage confidence and posture transformed within one term.",
      author: "Suchitra Banerjee",
      role: "Parent • Dance & Theatre Batch"
    },
    {
      quote: "Small batch sizes make all the difference. Concepts in Physics and Calculus were broken down clearly without rote memorization.",
      author: "Rishav Sen",
      role: "Class XII Scholar"
    },
    {
      quote: "Weekend theatre workshops here gave me practical voice projection and scene-work discipline I could never get from online tutorials.",
      author: "Meghna Dasgupta",
      role: "Adult Ensemble Member"
    }
  ],

  contact: {
    addressTitle: "Campus Address",
    addressLines: ["27 Gariahat Road, 2nd Floor", "Golpark, Kolkata 700019"],
    hoursTitle: "Admissions & Class Hours",
    hoursLines: ["Tuesday – Sunday: 9:30 AM – 8:30 PM", "Monday: Administrative Office Only (11 AM – 5 PM)"],
    deskTitle: "Admissions Desk",
    phoneDisplay: "+91 98304 55112",
    phoneHref: "tel:+919830455112",
    email: "admissions@aethelgardacademy.example",
    whatsappUrl: "https://wa.me",
    instagramUrl: "https://instagram.com"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  renderAcademyContent();
  initHeaderNav();
  initHeroTabs();
  initProgramFilter();
  initFloatingContact();
});

/* ==========================================================================
   1. RENDER CONFIGURABLE ACADEMY DATA
   ========================================================================== */
function renderAcademyContent() {
  document.title = `${ACADEMY_CONFIG.name} | Programs & Admissions`;
  document.getElementById("brandBadge").textContent = ACADEMY_CONFIG.badge;
  document.getElementById("brandName").textContent = ACADEMY_CONFIG.name;
  document.getElementById("footerName").textContent = ACADEMY_CONFIG.name;
  document.getElementById("footerTagline").textContent = ACADEMY_CONFIG.tagline;
  document.getElementById("footerCopy").innerHTML = `&copy; ${ACADEMY_CONFIG.copyrightYear} ${ACADEMY_CONFIG.name}. All rights reserved.`;

  const heroStage = document.getElementById("heroStage");
  const heroTabs = document.getElementById("heroTabs");

  heroStage.innerHTML = ACADEMY_CONFIG.slides.map((slide, i) => `
    <article class="hero-slide ${i === 0 ? "active" : ""}" style="background-image: url('${slide.image}');">
      <div class="hero-overlay">
        <div class="container">
          <div class="hero-copy">
            <span class="eyebrow">${slide.eyebrow}</span>
            <h1>${slide.heading}</h1>
            <p>${slide.description}</p>
            <a href="${slide.ctaHref}" class="btn-burgundy">${slide.ctaText}</a>
          </div>
        </div>
      </div>
    </article>
  `).join("");

  heroTabs.innerHTML = ACADEMY_CONFIG.slides.map((slide, i) => `
    <button type="button" class="hero-tab ${i === 0 ? "active" : ""}" data-slide="${i}">
      <small>${slide.tabLabel}</small>
      <strong>${slide.tabTitle}</strong>
    </button>
  `).join("");

  const filterBar = document.getElementById("programFilters");
  filterBar.innerHTML = ACADEMY_CONFIG.categories.map((cat, i) => `
    <button type="button" class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${cat.id}">${cat.label}</button>
  `).join("");

  const programsGrid = document.getElementById("programsGrid");
  programsGrid.innerHTML = ACADEMY_CONFIG.programs.map((item) => `
    <article class="program-card" data-cat="${item.category}">
      <div>
        <div class="program-top">
          <span class="level-badge">${item.level}</span>
          <span class="fee-tag">${item.fee}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
      <div class="schedule-line">${item.schedule}</div>
    </article>
  `).join("");

  const reviewsGrid = document.getElementById("reviewsGrid");
  reviewsGrid.innerHTML = ACADEMY_CONFIG.reviews.map((rev) => `
    <article class="review-card">
      <p>&ldquo;${rev.quote}&rdquo;</p>
      <div class="reviewer">
        <strong>${rev.author}</strong>
        <span>${rev.role}</span>
      </div>
    </article>
  `).join("");

  const c = ACADEMY_CONFIG.contact;
  document.getElementById("campusGrid").innerHTML = `
    <div class="campus-box">
      <h3>${c.addressTitle}</h3>
      <p>${c.addressLines.join("<br />")}</p>
    </div>
    <div class="campus-box">
      <h3>${c.hoursTitle}</h3>
      <p>${c.hoursLines.join("<br />")}</p>
    </div>
    <div class="campus-box">
      <h3>${c.deskTitle}</h3>
      <p>
        Phone: <a href="${c.phoneHref}">${c.phoneDisplay}</a><br />
        Email: <a href="mailto:${c.email}">${c.email}</a>
      </p>
    </div>
  `;

  document.getElementById("fabWhatsapp").href = c.whatsappUrl;
  document.getElementById("fabMail").href = `mailto:${c.email}`;
  document.getElementById("fabInstagram").href = c.instagramUrl;
}

/* ==========================================================================
   2. HEADER NAVIGATION
   ========================================================================== */
function initHeaderNav() {
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (!navToggle || !siteNav) return;

  navToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
    });
  });
}

/* ==========================================================================
   3. HERO TABBED SLIDER GALLERY
   ========================================================================== */
function initHeroTabs() {
  const slides = document.querySelectorAll("#heroStage .hero-slide");
  const tabs = document.querySelectorAll("#heroTabs .hero-tab");

  if (!slides.length || !tabs.length) return;

  let current = 0;
  let timer;

  function goTo(index) {
    slides[current].classList.remove("active");
    tabs[current].classList.remove("active");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("active");
    tabs[current].classList.add("active");
  }

  function resetAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5500);
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      goTo(idx);
      resetAuto();
    });
  });

  resetAuto();
}

/* ==========================================================================
   4. PROGRAM CATEGORY FILTER
   ========================================================================== */
function initProgramFilter() {
  const buttons = document.querySelectorAll("#programFilters .filter-btn");
  const cards = document.querySelectorAll("#programsGrid .program-card");

  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const match = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* ==========================================================================
   5. FLOATING CONTACT BUTTON (FAB)
   ========================================================================== */
function initFloatingContact() {
  const wrap = document.getElementById("fabWrap");
  const trigger = document.getElementById("fabTrigger");
  const menu = document.getElementById("fabMenu");

  if (!wrap || !trigger || !menu) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = wrap.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target) && wrap.classList.contains("open")) {
      wrap.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-hidden", "true");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => initReviewCarousel(".reviews-grid"));

function initReviewCarousel(selector) {
  const track = document.querySelector(`#reviews ${selector}`);
  if (!track) return;
  const controls = document.createElement("div");
  controls.className = "review-carousel-controls";
  controls.innerHTML = '<button type="button" class="review-carousel-button review-prev" aria-label="Previous reviews">←</button><button type="button" class="review-carousel-button review-next" aria-label="Next reviews">→</button>';
  track.insertAdjacentElement("afterend", controls);
  const prev = controls.querySelector(".review-prev");
  const next = controls.querySelector(".review-next");
  const step = () => { const card = track.firstElementChild; const gap = parseFloat(window.getComputedStyle(track).columnGap || "0"); return card ? card.getBoundingClientRect().width + gap : 0; };
  const update = () => { prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2; };
  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  requestAnimationFrame(update);
}
