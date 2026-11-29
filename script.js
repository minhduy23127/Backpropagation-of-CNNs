const slides = Array.from(document.querySelectorAll('.slide'));
const totalSlides = slides.length;
let currentSlide = 1;

const progressBar = document.getElementById('progress-bar');
const slideCounter = document.getElementById('slide-counter');
const notesDrawer = document.getElementById('notes-drawer');
const notesSlideNum = document.getElementById('notes-slide-num');
const notesContent = document.getElementById('notes-content');
const gridModal = document.getElementById('grid-modal');
const gridList = document.getElementById('grid-list');
const stage = document.getElementById('stage');

function scaleStage() {
  if (!stage) return;
  const padding = 32;
  const scaleX = (window.innerWidth - padding) / 1280;
  const scaleY = (window.innerHeight - padding) / 720;
  const scale = Math.min(scaleX, scaleY, 1.25);
  stage.style.transform = `scale(${Math.max(scale, 0.3)})`;
}

function buildGrid() {
  if (!gridList) return;
  gridList.innerHTML = '';
  slides.forEach((slide, idx) => {
    const num = idx + 1;
    const title = slide.dataset.title || `Slide ${num}`;
    const btn = document.createElement('button');
    btn.className = 'grid-item';
    btn.dataset.slide = num;
    btn.innerHTML = `<small>Slide ${num}</small><span>${title}</span>`;
    btn.addEventListener('click', () => {
      goToSlide(num);
      toggleGrid();
    });
    gridList.appendChild(btn);
  });
}

function updateUI() {
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx + 1 === currentSlide);
  });

  if (progressBar) {
    progressBar.style.width = `${(currentSlide / totalSlides) * 100}%`;
  }
  if (slideCounter) {
    slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
  }

  const activeSlide = slides[currentSlide - 1];
  if (activeSlide && notesSlideNum && notesContent) {
    notesSlideNum.textContent = currentSlide;
    notesContent.textContent = activeSlide.dataset.notes || 'Không có ghi chú cho slide này.';
  }

  document.querySelectorAll('.grid-item').forEach((item) => {
    item.classList.toggle('current', Number(item.dataset.slide) === currentSlide);
  });
}

function goToSlide(n) {
  const target = Math.max(1, Math.min(totalSlides, Number(n) || 1));
  currentSlide = target;
  updateUI();
}

function nextSlide() {
  if (currentSlide < totalSlides) {
    currentSlide += 1;
    updateUI();
  }
}

function prevSlide() {
  if (currentSlide > 1) {
    currentSlide -= 1;
    updateUI();
  }
}

function toggleNotes() {
  if (!notesDrawer) return;
  notesDrawer.classList.toggle('hidden');
}

function toggleGrid() {
  if (!gridModal) return;
  gridModal.classList.toggle('hidden');
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (e.key === 'Escape') {
    if (gridModal && !gridModal.classList.contains('hidden')) {
      gridModal.classList.add('hidden');
    } else if (notesDrawer && !notesDrawer.classList.contains('hidden')) {
      notesDrawer.classList.add('hidden');
    }
    return;
  }

  if (gridModal && !gridModal.classList.contains('hidden')) return;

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
  }
});

window.addEventListener('resize', scaleStage);

buildGrid();
scaleStage();
updateUI();
