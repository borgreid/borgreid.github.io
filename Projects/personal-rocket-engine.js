const track = document.querySelector('.personal-engine-photo-track');
const controls = document.querySelector('.personal-engine-carousel-controls');
const counter = controls.querySelector('.personal-engine-photo-count');
const slides = Array.from(track.children);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeIndex = 0;
let requestedIndex = null;

function showPosition(index) {
    activeIndex = index;
    const position = String(index + 1).padStart(2, '0');
    const total = String(slides.length).padStart(2, '0');
    if (counter.textContent !== position + ' / ' + total) {
        counter.textContent = position + ' / ' + total;
    }
}

function moveBy(step) {
    const index = requestedIndex ?? activeIndex;
    requestedIndex = Math.max(0, Math.min(index + step, slides.length - 1));
    if (Math.abs(track.scrollLeft - slides[requestedIndex].offsetLeft) < 1) {
        requestedIndex = null;
        return;
    }
    track.scrollTo({
        left: slides[requestedIndex].offsetLeft,
        behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
}

for (const button of controls.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => moveBy(Number(button.dataset.step)));
}

track.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    moveBy(event.key === 'ArrowLeft' ? -1 : 1);
});

track.addEventListener('scroll', () => {
    const index = Math.max(0, Math.min(Math.round(track.scrollLeft / track.clientWidth), slides.length - 1));
    showPosition(index);
    if (requestedIndex === index) requestedIndex = null;
}, { passive: true });

for (const eventName of ['pointerdown', 'wheel']) {
    track.addEventListener(eventName, () => { requestedIndex = null; }, { passive: true });
}

showPosition(0);
controls.hidden = false;
