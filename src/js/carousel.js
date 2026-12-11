// Page : index.html
const carousel = document.querySelector("#concert-carousel");

if (carousel) {
  const cards = Array.from(carousel.children);
  const previousButton = document.querySelector("[data-carousel-previous]");
  const nextButton = document.querySelector("[data-carousel-next]");
  const status = document.querySelector("[data-carousel-status]");

  if (previousButton && nextButton && status && cards.length > 0) {
    const updateControls = () => {
      const step = cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : cards[0].offsetWidth;
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      const firstVisible = Math.min(
        cards.length - 1,
        Math.max(0, Math.round(carousel.scrollLeft / step))
      );
      const visibleCount = Math.max(1, Math.round(carousel.clientWidth / step));
      const lastVisible = Math.min(cards.length, firstVisible + visibleCount);

      previousButton.disabled = firstVisible === 0;
      nextButton.disabled = carousel.scrollLeft >= maxScroll - 1;
      status.textContent = `Concerts ${firstVisible + 1} à ${lastVisible} sur ${cards.length}`;
    };

    const move = (direction) => {
      const step = cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : cards[0].offsetWidth;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      carousel.scrollBy({
        left: direction * step,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    };

    previousButton.addEventListener("click", () => move(-1));
    nextButton.addEventListener("click", () => move(1));
    carousel.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    updateControls();
  }
}
