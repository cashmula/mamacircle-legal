// The other pages: one still hour over the town, with falling snow.
(() => {
  const R = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const cv = document.querySelector("canvas.town");
  const header = document.getElementById("site-header");
  if (!cv) return;
  const sky = cv.parentElement, p = +cv.dataset.p, light = p > 0.7;
  const town = window.Town(cv, +cv.dataset.seed);
  const t0 = performance.now();
  function frame(now) {
    const bottom = sky.getBoundingClientRect().bottom;
    header.classList.toggle("day", bottom < 76);
    header.style.color = bottom < 76 ? "" : light ? "#2c2620" : "#fff";
    if (bottom > 0) town.draw(p, R ? 0 : (now - t0) / 1000);
    if (!R) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (R) addEventListener("scroll", () => requestAnimationFrame(frame), { passive: true });
  let width = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth === width && innerWidth <= 820) return;
    width = innerWidth;
    town.build();
    if (R) requestAnimationFrame(frame);
  });
})();
