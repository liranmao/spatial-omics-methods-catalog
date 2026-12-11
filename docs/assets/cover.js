/* Cover entrance + scroll fade. Only the cover fades; the rest of the page scrolls normally. */
(() => {
  "use strict";
  const cover = document.getElementById("top");
  requestAnimationFrame(() => document.documentElement.classList.add("cover-in"));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !cover) return;

  let ticking = false;
  const update = () => {
    const h = cover.offsetHeight || 1;
    cover.style.setProperty("--p", Math.min(Math.max(scrollY / (h * .8), 0), 1).toFixed(3));
    ticking = false;
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  update();
})();
