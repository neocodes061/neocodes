document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initHeroSlider();
  initMenuFilter();
  initFloatingContact();
});

/* ==========================================================================
   1. HEADER & MOBILE NAVIGATION
   ========================================================================== */
function initHeader() {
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
   2. HERO SLIDER GALLERY
   ========================================================================== */
function initHeroSlider() {
  const slides = document.querySelectorAll("#heroSlides .slide");
  const dotsContainer = document.getElementById("sliderDots");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");

  if (!slides.length || !dotsContainer) return;

  let currentIndex = 0;
  let autoPlayTimer;

  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.className = idx === 0 ? "slider-dot active" : "slider-dot";
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(idx);
      resetTimer();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".slider-dot");

  function goToSlide(index) {
    slides[currentIndex].classList.remove("active");
    dots[currentIndex].classList.remove("active");

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active");
  }

  function resetTimer() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
  }

  prevBtn?.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
    resetTimer();
  });

  nextBtn?.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
    resetTimer();
  });

  resetTimer();
}

/* ==========================================================================
   3. MENU CATEGORY FILTER
   ========================================================================== */
function initMenuFilter() {
  const tabButtons = document.querySelectorAll("#menuTabs .tab-btn");
  const menuCards = document.querySelectorAll("#menuGrid .menu-card");

  if (!tabButtons.length || !menuCards.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.category;

      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      menuCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("hidden", !matches);
      });
    });
  });
}

/* ==========================================================================
   4. FLOATING CONTACT BUTTON (FAB)
   ========================================================================== */
function initFloatingContact() {
  const fabContainer = document.getElementById("fabContainer");
  const fabTrigger = document.getElementById("fabTrigger");
  const fabOptions = document.getElementById("fabOptions");

  if (!fabContainer || !fabTrigger || !fabOptions) return;

  fabTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = fabContainer.classList.toggle("open");
    fabTrigger.setAttribute("aria-expanded", String(isOpen));
    fabOptions.setAttribute("aria-hidden", String(!isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!fabContainer.contains(e.target) && fabContainer.classList.contains("open")) {
      fabContainer.classList.remove("open");
      fabTrigger.setAttribute("aria-expanded", "false");
      fabOptions.setAttribute("aria-hidden", "true");
    }
  });
}
