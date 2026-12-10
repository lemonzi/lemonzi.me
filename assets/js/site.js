/* ==========================================================================
   lemonzi.me — Lightweight Vanilla JS (v2)
   1. Compact sticky mobile navigation toggle
   2. Responsive native <dialog> lightbox for photo masonry & galleries
   ========================================================================== */

(() => {
  // 1. Mobile navigation toggle
  const toggleBtn = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggleBtn && nav) {
    const mq = window.matchMedia("(max-width: 860px)");
    const syncNav = () => {
      if (mq.matches) {
        nav.dataset.collapsed = toggleBtn.getAttribute("aria-expanded") === "true" ? "false" : "true";
      } else {
        nav.dataset.collapsed = "false";
      }
    };
    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      syncNav();
    });
    mq.addEventListener("change", syncNav);
    syncNav();
  }

  // 2. Native <dialog> gallery lightbox
  const galleries = document.querySelectorAll("[data-gallery]");
  if (!galleries.length) return;

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Image viewer");
  dialog.setAttribute("closedby", "any");
  dialog.innerHTML = `
    <div class="lightbox-frame">
      <div class="lightbox-stage">
        <img class="lightbox-img" src="" alt="">
      </div>
      <div class="lightbox-bar">
        <p class="lightbox-caption"></p>
        <div class="lightbox-meta-controls">
          <span class="lightbox-counter"></span>
          <div class="lightbox-controls">
            <button type="button" class="lightbox-btn" data-action="prev" aria-label="Previous image">&larr; Prev</button>
            <button type="button" class="lightbox-btn" data-action="next" aria-label="Next image">Next &rarr;</button>
            <button type="button" class="lightbox-btn" data-action="close" aria-label="Close image viewer">Close &times;</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(dialog);

  const imgEl = dialog.querySelector(".lightbox-img");
  const captionEl = dialog.querySelector(".lightbox-caption");
  const counterEl = dialog.querySelector(".lightbox-counter");
  const prevBtn = dialog.querySelector('[data-action="prev"]');
  const nextBtn = dialog.querySelector('[data-action="next"]');
  const closeBtn = dialog.querySelector('[data-action="close"]');

  let activeItems = [];
  let activeIndex = 0;

  const render = () => {
    const item = activeItems[activeIndex];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.alt || item.caption || "";
    captionEl.textContent = item.caption || "";
    captionEl.hidden = !item.caption;
    counterEl.textContent = activeItems.length > 1 ? `${activeIndex + 1} / ${activeItems.length}` : "";
    const multi = activeItems.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
  };

  const step = (delta) => {
    if (activeItems.length <= 1) return;
    activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
    render();
  };

  galleries.forEach((gallery) => {
    const triggers = Array.from(gallery.querySelectorAll(".gallery-trigger"));
    const items = triggers.map((btn) => ({
      src: btn.dataset.full || btn.querySelector("img")?.src || "",
      alt: btn.querySelector("img")?.alt || "",
      caption: btn.dataset.caption || "",
    }));

    triggers.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        activeItems = items;
        activeIndex = idx;
        render();
        dialog.showModal();
      });
    });
  });

  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
  closeBtn.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  });
})();
