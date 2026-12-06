import { HERO_IMAGES, UNIT_GALLERIES, type SlideImage, type UnitId } from "./data.js";

const HERO_INTERVAL_MS = 5000;

function applySlide(imgElement: HTMLImageElement, slide: SlideImage): void {
  imgElement.src = slide.src;
  imgElement.alt = slide.alt;
}

function initHeroSlideshow(images: SlideImage[], intervalMs: number): void {
  const heroImg = document.querySelector<HTMLImageElement>("#hero-img");
  if (!heroImg || images.length <= 1) return;

  let currentIndex = 0;
  let timerId: number | null = null;
  applySlide(heroImg, images[currentIndex]!);

  const advance = (): void => {
    currentIndex = (currentIndex + 1) % images.length;
    applySlide(heroImg, images[currentIndex]!);
  };

  const start = (): void => {
    if (timerId !== null) return;
    timerId = window.setInterval(advance, intervalMs);
  };

  const stop = (): void => {
    if (timerId === null) return;
    window.clearInterval(timerId);
    timerId = null;
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  start();
}

function isUnitId(value: string | undefined): value is UnitId {
  return Boolean(value && value in UNIT_GALLERIES);
}

function initUnitCarousels(): void {
  const cards = document.querySelectorAll<HTMLElement>(".unit-card[data-unit-id]");

  cards.forEach((card) => {
    const unitId = card.dataset.unitId;
    if (!isUnitId(unitId)) return;

    const images = UNIT_GALLERIES[unitId];
    const imgElement = card.querySelector<HTMLImageElement>(".carousel-img");
    const prevBtn = card.querySelector<HTMLButtonElement>(".carousel-btn.prev");
    const nextBtn = card.querySelector<HTMLButtonElement>(".carousel-btn.next");

    if (!imgElement || !prevBtn || !nextBtn || images.length === 0) return;

    let currentIndex = 0;
    applySlide(imgElement, images[currentIndex]!);

    const goTo = (nextIndex: number): void => {
      currentIndex = (nextIndex + images.length) % images.length;
      applySlide(imgElement, images[currentIndex]!);
    };

    prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
    nextBtn.addEventListener("click", () => goTo(currentIndex + 1));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroSlideshow(HERO_IMAGES, HERO_INTERVAL_MS);
  initUnitCarousels();
});