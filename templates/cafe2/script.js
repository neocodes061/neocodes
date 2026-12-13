document.addEventListener("DOMContentLoaded", () => {
  initHeaderGrid();
  initBentoSlider();
  initSpecFilter();
  initFloatingContact();
});

/* ==========================================================================
   1. HEADER NAVIGATION
   ========================================================================== */
function initHeaderGrid() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => initReviewCarousel(".notes-grid"));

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
   2. HERO BENTO SLIDER GALLERY
   ========================================================================== */
function initBentoSlider() {
  const slides = document.querySelectorAll("#bentoDeck .bento-slide");
  const tabs = document.querySelectorAll("#stripTabs .strip-tab");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  if (!slides.length || !tabs.length) return;

  let activeIdx = 0;
  let autoTimer;

  function showSlide(nextIdx) {
    slides[activeIdx].classList.remove("active");
    tabs[activeIdx].classList.remove("active");

    activeIdx = (nextIdx + slides.length) % slides.length;

    slides[activeIdx].classList.add("active");
    tabs[activeIdx].classList.add("active");
  }

  function resetCycle() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => showSlide(activeIdx + 1), 5500);
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      showSlide(idx);
      resetCycle();
    });
  });

  prevBtn?.addEventListener("click", () => {
    showSlide(activeIdx - 1);
    resetCycle();
  });

  nextBtn?.addEventListener("click", () => {
    showSlide(activeIdx + 1);
    resetCycle();
  });

  resetCycle();
}

/* ==========================================================================
   3. MENU SPEC SHEET FILTER
   ========================================================================== */
function initSpecFilter() {
  const chips = document.querySelectorAll("#menuFilters .filter-chip");
  const rows = document.querySelectorAll("#specTable .spec-row");

  if (!chips.length || !rows.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const target = chip.dataset.cat;

      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      rows.forEach((row) => {
        const show = target === "all" || row.dataset.cat === target;
        row.classList.toggle("is-hidden", !show);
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
