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

const lineup = document.querySelector("[data-lineup-accordion]");

if (lineup) {
  const buttons = [...lineup.querySelectorAll(".tier-toggle")];
  const panels = buttons.map(button => document.getElementById(button.getAttribute("aria-controls")));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let change = 0;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const opening = button.getAttribute("aria-expanded") === "false";
      const currentChange = ++change;

      buttons.forEach((control, index) => {
        const expanded = opening && control === button;
        control.setAttribute("aria-expanded", String(expanded));
        panels[index].setAttribute("aria-hidden", String(!expanded));
      });

      if (!opening) return;

      requestAnimationFrame(async () => {
        // Wait until the outgoing and incoming rows finish resizing before scrolling.
        const transitions = panels.flatMap(panel => panel.getAnimations());
        await Promise.allSettled(transitions.map(animation => animation.finished));
        if (currentChange !== change) return;

        button.closest(".tier").scrollIntoView({
          block: "nearest",
          behavior: reducedMotion.matches ? "instant" : "smooth"
        });
      });
    });
  });
}
