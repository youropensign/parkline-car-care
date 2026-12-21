const comparison = document.querySelector("[data-comparison]");

if (comparison) {
  const slider = comparison.querySelector('input[type="range"]');
  const photos = comparison.querySelectorAll(".proof-image");

  function updateComparison() {
    const before = Number(slider.value);
    comparison.style.setProperty("--split", before + "%");
    slider.setAttribute("aria-valuetext", (100 - before) + "% after");
  }

  // Position privacy masks over the original image coordinates after object-fit: cover.
  // The pilot photographs themselves remain unaltered.
  function positionBrandMasks() {
    for (const photo of photos) {
      const image = photo.querySelector("img");
      const imageWidth = image.naturalWidth || Number(image.getAttribute("width"));
      const imageHeight = image.naturalHeight || Number(image.getAttribute("height"));
      const width = photo.clientWidth;
      const height = photo.clientHeight;
      if (!imageWidth || !imageHeight || !width || !height) continue;

      const scale = Math.max(width / imageWidth, height / imageHeight);
      const offsetX = (width - imageWidth * scale) * 0.5;
      const offsetY = (height - imageHeight * scale) * 0.82;

      for (const mask of photo.querySelectorAll("[data-mask]")) {
        const [x, y, maskWidth, maskHeight] = mask.dataset.mask.split(",").map(Number);
        mask.style.left = offsetX + x * scale + "px";
        mask.style.top = offsetY + y * scale + "px";
        mask.style.width = maskWidth * scale + "px";
        mask.style.height = maskHeight * scale + "px";
      }
    }
  }

  slider.addEventListener("input", updateComparison);
  for (const photo of photos) photo.querySelector("img").addEventListener("load", positionBrandMasks);
  new ResizeObserver(positionBrandMasks).observe(comparison);
  updateComparison();
  positionBrandMasks();
}
