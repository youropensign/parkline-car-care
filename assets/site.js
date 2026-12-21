const comparison = document.querySelector("[data-comparison]");

if (comparison) {
  const slider = comparison.querySelector('input[type="range"]');

  function updateComparison() {
    const before = Number(slider.value);
    comparison.style.setProperty("--split", before + "%");
    slider.setAttribute("aria-valuetext", (100 - before) + "% after");
  }

  function moveDivider(event) {
    const bounds = comparison.getBoundingClientRect();
    slider.value = Math.round(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100)));
    updateComparison();
  }

  slider.addEventListener("input", updateComparison);

  slider.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    slider.focus({ preventScroll: true });
    slider.setPointerCapture(event.pointerId);
    moveDivider(event);
  });

  slider.addEventListener("pointermove", (event) => {
    if (slider.hasPointerCapture(event.pointerId)) moveDivider(event);
  });

  slider.addEventListener("pointerup", (event) => {
    if (!slider.hasPointerCapture(event.pointerId)) return;
    moveDivider(event);
    slider.releasePointerCapture(event.pointerId);
  });

  updateComparison();
}
