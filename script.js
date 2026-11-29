// ==========================================================================
// Backpropagation trong CNN - Presentation Controller (script.js)
// ==========================================================================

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

// Co giãn khung trình chiếu 1280x720 vừa với kích thước cửa sổ trình duyệt
function scaleStage() {
  if (!stage) return;
  const padding = 32;
  const scaleX = (window.innerWidth - padding) / 1280;
  const scaleY = (window.innerHeight - padding) / 720;
  const scale = Math.min(scaleX, scaleY, 1.25);
  stage.style.transform = `scale(${Math.max(scale, 0.3)})`;
}

// Tạo danh sách các slide trong chế độ xem lưới (Tất cả)
function buildGrid() {
  if (!gridList) return;
  gridList.innerHTML = '';
  slides.forEach((slide, idx) => {
    const num = idx + 1;
    const title = slide.dataset.title || `Slide ${num}`;
    const btn = document.createElement('button');
    btn.type = 'button';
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

// Cập nhật giao diện khi chuyển slide
function updateUI() {
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx + 1 === currentSlide);
  });

  if (progressBar && totalSlides > 0) {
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

  if (history.replaceState) {
    history.replaceState(null, '', `#slide-${currentSlide}`);
  }
}

// Chuyển đến slide bất kỳ
function goToSlide(n) {
  if (totalSlides === 0) return;
  const target = Math.max(1, Math.min(totalSlides, Number(n) || 1));
  currentSlide = target;
  updateUI();
}

// Chuyển sang slide tiếp theo
function nextSlide() {
  if (currentSlide < totalSlides) {
    currentSlide += 1;
    updateUI();
  }
}

// Quay lại slide trước đó
function prevSlide() {
  if (currentSlide > 1) {
    currentSlide -= 1;
    updateUI();
  }
}

// Bật/tắt khung ghi chú thuyết trình
function toggleNotes() {
  if (!notesDrawer) return;
  notesDrawer.classList.toggle('hidden');
}

// Bật/tắt chế độ xem tất cả slide
function toggleGrid() {
  if (!gridModal) return;
  gridModal.classList.toggle('hidden');
}

// Bật/tắt chế độ toàn màn hình
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

// Gắn các hàm vào window để đảm bảo onclick trong HTML luôn gọi được
window.goToSlide = goToSlide;
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.toggleNotes = toggleNotes;
window.toggleGrid = toggleGrid;
window.toggleFullscreen = toggleFullscreen;

// Điều khiển bằng bàn phím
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

// Hỗ trợ vuốt trái/phải trên màn hình cảm ứng
let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const diffX = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diffX) > 50) {
    if (diffX < 0) nextSlide();
    else prevSlide();
  }
}, { passive: true });

window.addEventListener('resize', scaleStage);

// Khởi tạo ban đầu
function initPresentation() {
  buildGrid();
  scaleStage();
  const match = window.location.hash.match(/^#slide-(\d+)$/);
  if (match) {
    goToSlide(Number(match[1]));
  } else {
    updateUI();
  }
}

initPresentation();
