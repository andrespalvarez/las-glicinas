import { HERO_IMAGES, UNIT_GALLERIES } from "./data.js";
const HERO_INTERVAL_MS = 5000;
function applySlide(imgElement, slide) {
    imgElement.src = slide.src;
    imgElement.alt = slide.alt;
}
function initHeroSlideshow(images, intervalMs) {
    const heroImg = document.querySelector("#hero-img");
    if (!heroImg || images.length <= 1)
        return;
    let currentIndex = 0;
    let timerId = null;
    applySlide(heroImg, images[currentIndex]);
    const advance = () => {
        currentIndex = (currentIndex + 1) % images.length;
        applySlide(heroImg, images[currentIndex]);
    };
    const start = () => {
        if (timerId !== null)
            return;
        timerId = window.setInterval(advance, intervalMs);
    };
    const stop = () => {
        if (timerId === null)
            return;
        window.clearInterval(timerId);
        timerId = null;
    };
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stop();
        }
        else {
            start();
        }
    });
    start();
}
function isUnitId(value) {
    return Boolean(value && value in UNIT_GALLERIES);
}
function initUnitCarousels() {
    const cards = document.querySelectorAll(".unit-card[data-unit-id]");
    cards.forEach((card) => {
        const unitId = card.dataset.unitId;
        if (!isUnitId(unitId))
            return;
        const images = UNIT_GALLERIES[unitId];
        const imgElement = card.querySelector(".carousel-img");
        const prevBtn = card.querySelector(".carousel-btn.prev");
        const nextBtn = card.querySelector(".carousel-btn.next");
        if (!imgElement || !prevBtn || !nextBtn || images.length === 0)
            return;
        let currentIndex = 0;
        applySlide(imgElement, images[currentIndex]);
        const goTo = (nextIndex) => {
            currentIndex = (nextIndex + images.length) % images.length;
            applySlide(imgElement, images[currentIndex]);
        };
        prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
        nextBtn.addEventListener("click", () => goTo(currentIndex + 1));
    });
}
document.addEventListener("DOMContentLoaded", () => {
    initHeroSlideshow(HERO_IMAGES, HERO_INTERVAL_MS);
    initUnitCarousels();
});
//# sourceMappingURL=main.js.map