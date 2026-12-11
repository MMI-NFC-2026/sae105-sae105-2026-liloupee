// Pages : les-abeilles-electriques.html, nila.html
const dialog = document.querySelector("[data-gallery-dialog]");

if (dialog) {
  const triggers = Array.from(document.querySelectorAll("[data-gallery-item]"));
  const image = dialog.querySelector("[data-gallery-image]");
  const caption = dialog.querySelector("[data-gallery-caption]");
  const previousButton = dialog.querySelector("[data-gallery-previous]");
  const nextButton = dialog.querySelector("[data-gallery-next]");
  const closeButton = dialog.querySelector("[data-gallery-close]");
  let currentIndex = 0;
  let triggerBeforeOpen = null;

  const getCaption = (trigger) => {
    const figureCaption = trigger.closest("figure")?.querySelector("figcaption");
    return figureCaption?.textContent.trim() ?? "";
  };

  const showImage = (index) => {
    currentIndex = (index + triggers.length) % triggers.length;
    const triggerImage = triggers[currentIndex].querySelector("img");

    image.src = triggerImage.currentSrc || triggerImage.src;
    image.alt = triggerImage.alt;
    caption.textContent = getCaption(triggers[currentIndex]);
    caption.hidden = !caption.textContent;
  };

  const openGallery = (trigger) => {
    triggerBeforeOpen = trigger;
    showImage(triggers.indexOf(trigger));
    dialog.showModal();
  };

  const closeGallery = () => {
    dialog.close();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openGallery(trigger));
  });

  previousButton.addEventListener("click", () => showImage(currentIndex - 1));
  nextButton.addEventListener("click", () => showImage(currentIndex + 1));
  closeButton.addEventListener("click", closeGallery);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeGallery();
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      showImage(currentIndex + 1);
    }
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeGallery();
  });

  dialog.addEventListener("close", () => {
    triggerBeforeOpen?.focus();
  });
}
