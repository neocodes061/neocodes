document.addEventListener("DOMContentLoaded", () => {
  initHeaderMenu();
  initChapterGallery();
  initMenuIndex();
  initFloatingContact();
});

/* ==========================================================================
   1. HEADER NAVIGATION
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

document.addEventListener("DOMContentLoaded", () => initReviewCarousel(".margin-notes"));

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
   2. HERO CHAPTER SPINE GALLERY
   ========================================================================== */
function initChapterGallery() {
  const spineBtns = document.querySelectorAll("#chapterSpine .spine-btn");
  const slides = document.querySelectorAll("#heroStage .stage-slide");

  if (!spineBtns.length || !slides.length) return;

  let activeIndex = 0;
  let autoCycle;

  function activateChapter(index) {
    spineBtns[activeIndex].classList.remove("active");
    slides[activeIndex].classList.remove("active");

    activeIndex = (index + slides.length) % slides.length;

    spineBtns[activeIndex].classList.add("active");
    slides[activeIndex].classList.add("active");
  }

  function startCycle() {
    clearInterval(autoCycle);
    autoCycle = setInterval(() => activateChapter(activeIndex + 1), 5500);
  }

  spineBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activateChapter(idx);
      startCycle();
    });
  });

  startCycle();
}

/* ==========================================================================
   3. MENU & PASSES INDEX FILTER
   ========================================================================== */
function initMenuIndex() {
  const railBtns = document.querySelectorAll("#menuFilters .rail-btn");
  const entries = document.querySelectorAll("#menuIndex .index-entry");

  if (!railBtns.length || !entries.length) return;

  railBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      railBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      entries.forEach((entry) => {
        const show = filter === "all" || entry.dataset.category === filter;
        entry.classList.toggle("is-hidden", !show);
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
  const menu = document.getElementById("fabMenu");

  if (!wrap || !trigger || !menu) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = wrap.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-hidden", String(!isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target) && wrap.classList.contains("open")) {
      wrap.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-hidden", "true");
    }
  });
}
