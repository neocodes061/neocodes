document.addEventListener("DOMContentLoaded", () => {
  initSplitHeader();
  initPanoramaSlider();
  initMenuTabs();
  initFloatingContact();
});

/* ==========================================================================
   1. HEADER MOBILE DRAWER
   ========================================================================== */
function initSplitHeader() {
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileDrawer");

  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    drawer.classList.toggle("open");
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => initReviewCarousel(".bubbles-grid"));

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
   2. HERO PANORAMA SLIDER GALLERY
   ========================================================================== */
function initPanoramaSlider() {
  const slides = document.querySelectorAll("#heroStage .hero-slide");
  const pills = document.querySelectorAll("#heroSwitcher .switch-pill");

  if (!slides.length || !pills.length) return;

  let current = 0;
  let timer;

  function showSlide(nextIdx) {
    slides[current].classList.remove("active");
    pills[current].classList.remove("active");

    current = (nextIdx + slides.length) % slides.length;

    slides[current].classList.add("active");
    pills[current].classList.add("active");
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 5500);
  }

  pills.forEach((pill, idx) => {
    pill.addEventListener("click", () => {
      showSlide(idx);
      startAuto();
    });
  });

  startAuto();
}

/* ==========================================================================
   3. MENU CATEGORY FILTER
   ========================================================================== */
function initMenuTabs() {
  const pills = document.querySelectorAll("#menuTabs .tab-pill");
  const rows = document.querySelectorAll("#menuItems .menu-row");

  if (!pills.length || !rows.length) return;

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.dataset.cat;

      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      rows.forEach((row) => {
        const match = cat === "all" || row.dataset.cat === cat;
        row.classList.toggle("is-hidden", !match);
      });
    });
  });
}

/* ==========================================================================
   4. FLOATING CONTACT BUTTON (FAB)
   ========================================================================== */
function initFloatingContact() {
  const wrap = document.getElementById("fabWrap");
  const trigger = document.getElementById("fabTrigger");
  const options = document.getElementById("fabOptions");

  if (!wrap || !trigger || !options) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = wrap.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
    options.setAttribute("aria-hidden", String(!isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target) && wrap.classList.contains("open")) {
      wrap.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      options.setAttribute("aria-hidden", "true");
    }
  });
}
