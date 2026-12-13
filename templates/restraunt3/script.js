document.addEventListener("DOMContentLoaded", () => {
  initSidebarNav();
  initHeroGallery();
  initMenuTabs();
  initFloatingContact();
});

/* ==========================================================================
   1. HEADER NAVIGATION
   ========================================================================== */
function initSidebarNav() {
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

document.addEventListener("DOMContentLoaded", () => initReviewCarousel(".reviews-ledger"));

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
   2. HERO SLIDER GALLERY
   ========================================================================== */
function initHeroGallery() {
  const slides = document.querySelectorAll("#heroFrame .hero-slide");
  const dotsWrap = document.getElementById("slideDots");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const numEl = document.getElementById("slideNum");

  if (!slides.length || !dotsWrap) return;

  let current = 0;

  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = idx === 0 ? "slide-dot active" : "slide-dot";
    dot.setAttribute("aria-label", `Slide ${idx + 1}`);
    dot.addEventListener("click", () => goTo(idx));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll(".slide-dot");

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("active");
    dots[current].classList.add("active");

    if (numEl) {
      numEl.textContent = String(current + 1).padStart(2, "0");
    }
  }

  prevBtn?.addEventListener("click", () => goTo(current - 1));
  nextBtn?.addEventListener("click", () => goTo(current + 1));
}

/* ==========================================================================
   3. MENU CATEGORY FILTER
   ========================================================================== */
function initMenuTabs() {
  const buttons = document.querySelectorAll("#menuTabs .tab-btn");
  const rows = document.querySelectorAll("#menuTable .menu-row");

  if (!buttons.length || !rows.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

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
