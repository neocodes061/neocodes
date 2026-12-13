document.addEventListener("DOMContentLoaded", () => {
  initHeaderMenu();
  initAccordionGallery();
  initMenuFilter();
  initFloatingContact();
});

/* ==========================================================================
   1. HEADER MOBILE MENU
   ========================================================================== */
function initHeaderMenu() {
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

document.addEventListener("DOMContentLoaded", () => initReviewCarousel(".quotes-row"));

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
   2. HERO EXPANDING ACCORDION GALLERY
   ========================================================================== */
function initAccordionGallery() {
  const panels = document.querySelectorAll("#accordionGallery .acc-panel");
  const prevBtn = document.getElementById("prevPanel");
  const nextBtn = document.getElementById("nextPanel");
  const statusEl = document.getElementById("galleryStatus");

  if (!panels.length) return;

  const labels = ["01 / 03 — THE HEARTH", "02 / 03 — GARDEN TERRACE", "03 / 03 — CHEF'S COUNTER"];
  let current = 0;
  let timer;

  function activatePanel(idx) {
    panels[current].classList.remove("active");
    current = (idx + panels.length) % panels.length;
    panels[current].classList.add("active");

    if (statusEl) {
      statusEl.textContent = labels[current] || "";
    }
  }

  function resetCycle() {
    clearInterval(timer);
    timer = setInterval(() => activatePanel(current + 1), 5500);
  }

  panels.forEach((panel, idx) => {
    panel.addEventListener("click", () => {
      if (idx !== current) {
        activatePanel(idx);
        resetCycle();
      }
    });
  });

  prevBtn?.addEventListener("click", () => {
    activatePanel(current - 1);
    resetCycle();
  });

  nextBtn?.addEventListener("click", () => {
    activatePanel(current + 1);
    resetCycle();
  });

  resetCycle();
}

/* ==========================================================================
   3. MENU CATEGORY FILTER
   ========================================================================== */
function initMenuFilter() {
  const buttons = document.querySelectorAll("#menuFilters .filter-btn");
  const cards = document.querySelectorAll("#dishGrid .dish-card");

  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const show = cat === "all" || card.dataset.cat === cat;
        card.classList.toggle("is-hidden", !show);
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
    const open = wrap.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(open));
    options.setAttribute("aria-hidden", String(!open));
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target) && wrap.classList.contains("open")) {
      wrap.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      options.setAttribute("aria-hidden", "true");
    }
  });
}
