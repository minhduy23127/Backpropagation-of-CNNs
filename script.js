// ==========================================================================
// Slide Deck Controller (Navigation, Responsive Scaling, Grid & Notes)
// ==========================================================================
const slides = Array.from(document.querySelectorAll('.slide'));
const totalSlides = slides.length;
const stage = document.getElementById('stage');
const progressBar = document.getElementById('progress-bar');
const slideCounter = document.getElementById('slide-counter');
const notesDrawer = document.getElementById('notes-drawer');
const notesSlideNum = document.getElementById('notes-slide-num');
const notesContent = document.getElementById('notes-content');
const gridModal = document.getElementById('grid-modal');
const gridList = document.getElementById('grid-list');

let currentSlide = 1;

// Scale 1280x720 stage smoothly to fit any screen size
function fitStage() {
  const padding = 24;
  const availW = window.innerWidth - padding;
  const availH = window.innerHeight - padding;
  const scale = Math.min(availW / 1280, availH / 720);
  stage.style.transform = `scale(${scale})`;
}

function goToSlide(n) {
  const target = Math.max(1, Math.min(totalSlides, Number(n) || 1));
  currentSlide = target;

  slides.forEach((el, idx) => {
    el.classList.toggle('active', idx + 1 === currentSlide);
  });

  // Update progress bar & counter
  const pct = (currentSlide / totalSlides) * 100;
  progressBar.style.width = `${pct}%`;
  slideCounter.textContent = `${currentSlide} / ${totalSlides}`;

  // Update speaker notes
  const activeEl = slides[currentSlide - 1];
  notesSlideNum.textContent = currentSlide;
  notesContent.textContent = activeEl.dataset.notes || 'Không có ghi chú cho slide này.';

  // Sync URL hash without scrolling
  history.replaceState(null, '', `#slide-${currentSlide}`);

  // Highlight active item in grid modal if open
  document.querySelectorAll('.grid-item').forEach((item, idx) => {
    item.classList.toggle('current', idx + 1 === currentSlide);
  });
}

function nextSlide() {
  if (currentSlide < totalSlides) goToSlide(currentSlide + 1);
}

function prevSlide() {
  if (currentSlide > 1) goToSlide(currentSlide - 1);
}

function toggleNotes() {
  notesDrawer.classList.toggle('hidden');
}

function toggleGrid() {
  gridModal.classList.toggle('hidden');
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

// Build Slide Overview Grid
function buildGrid() {
  gridList.innerHTML = '';
  slides.forEach((slide, idx) => {
    const num = idx + 1;
    const btn = document.createElement('button');
    btn.className = 'grid-item' + (num === currentSlide ? ' current' : '');
    btn.innerHTML = `<small>Slide ${num}</small><span>${slide.dataset.title || ''}</span>`;
    btn.onclick = () => {
      goToSlide(num);
      toggleGrid();
    };
    gridList.appendChild(btn);
  });
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  switch (e.key) {
    case 'ArrowRight':
    case 'PageDown':
    case ' ':
      e.preventDefault();
      nextSlide();
      break;
    case 'ArrowLeft':
    case 'PageUp':
      e.preventDefault();
      prevSlide();
      break;
    case 'Home':
      e.preventDefault();
      goToSlide(1);
      break;
    case 'End':
      e.preventDefault();
      goToSlide(totalSlides);
      break;
    case 'm':
    case 'M':
      goToSlide(2);
      break;
    case 'g':
    case 'G':
      toggleGrid();
      break;
    case 'n':
    case 'N':
      toggleNotes();
      break;
    case 'f':
    case 'F':
      toggleFullscreen();
      break;
    case 'Escape':
      gridModal.classList.add('hidden');
      notesDrawer.classList.add('hidden');
      break;
  }
});

// Touch Swipe Support for Mobile/Tablet
let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 50) {
    if (dx < 0) nextSlide();
    else prevSlide();
  }
}, { passive: true });

// Init on load
window.addEventListener('resize', fitStage);
window.addEventListener('hashchange', () => {
  const match = location.hash.match(/slide-(\d+)/);
  if (match) goToSlide(parseInt(match[1], 10));
});

fitStage();
buildGrid();
const initMatch = location.hash.match(/slide-(\d+)/);
goToSlide(initMatch ? parseInt(initMatch[1], 10) : 1);
