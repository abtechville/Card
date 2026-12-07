(function () {
  const downloadPngBtn = document.getElementById("downloadPngBtn");
  const downloadBtnText = document.getElementById("downloadBtnText");

  const cardFrame = document.getElementById("cardPreviewBtn");
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const toast = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Visual confirmation when downloading the PNG card
  if (downloadPngBtn) {
    downloadPngBtn.addEventListener("click", () => {
      if (downloadBtnText) {
        const originalText = downloadBtnText.textContent;
        downloadBtnText.textContent = "Downloading Card...";
        setTimeout(() => {
          downloadBtnText.textContent = originalText;
        }, 1800);
      }
      showToast("Business card PNG download started");
    });
  }

  // Lightbox preview open/close
  function openLightbox() {
    if (!lightbox) return;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (cardFrame) cardFrame.focus();
  }

  if (cardFrame) {
    cardFrame.addEventListener("click", openLightbox);
  }
  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener("click", closeLightbox);
  }
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  // Subtle 3D tilt on desktop pointer hover
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (cardFrame && !prefersReducedMotion) {
    cardFrame.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = cardFrame.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 5).toFixed(2);
      const rotateY = (x * 6).toFixed(2);
      cardFrame.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
    });

    cardFrame.addEventListener("pointerleave", () => {
      cardFrame.style.transform = "";
    });
  }
})();
