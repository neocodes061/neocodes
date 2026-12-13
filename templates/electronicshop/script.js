document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroDeck();
  initCatalogFilter();
  initFloatingContact();
});

/* ==========================================================================
   1. HEADER NAVIGATION
   ========================================================================== */
function initNavigation() {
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

/* ==========================================================================
   2. HERO SLIDER GALLERY (PROGRESS TRACKS)
   ========================================================================== */
function initHeroDeck() {
  const tracks = document.querySelectorAll("#heroTracks .track-btn");
  const slides = document.querySelectorAll("#heroDeck .deck-slide");

  if (!tracks.length || !slides.length) return;

  let current = 0;
  let intervalId;

  function showSlide(index) {
    tracks[current].classList.remove("active");
    slides[current].classList.remove("active");

    current = (index + slides.length) % slides.length;

    tracks[current].classList.add("active");
    slides[current].classList.add("active");
  }

  function startAuto() {
    clearInterval(intervalId);
    intervalId = setInterval(() => showSlide(current + 1), 5000);
  }

  tracks.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      showSlide(idx);
      startAuto();
    });
  });

  startAuto();
}

/* ==========================================================================
   3. CATALOG CATEGORY FILTER
   ========================================================================== */
function initCatalogFilter() {
  const pills = document.querySelectorAll("#catalogFilters .pill-btn");
  const cards = document.querySelectorAll("#catalogGrid .product-card");

  if (!pills.length || !cards.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.dataset.cat;

      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      cards.forEach((card) => {
        const match = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("hidden-item", !match);
      });
    });
  });
}

/* ==========================================================================
   4. FLOATING CONTACT BUTTON (FAB)
   ========================================================================== */
function initFloatingContact() {
  const box = document.getElementById("fabBox");
  const trigger = document.getElementById("fabTrigger");
  const list = document.getElementById("fabList");

  if (!box || !trigger || !list) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = box.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(open));
    list.setAttribute("aria-hidden", String(!open));
  });

  document.addEventListener("click", (e) => {
    if (!box.contains(e.target) && box.classList.contains("open")) {
      box.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      list.setAttribute("aria-hidden", "true");
    }
  });
}
