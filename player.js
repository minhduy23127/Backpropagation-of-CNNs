// Trình chiếu tĩnh. Không cần máy chủ ứng dụng hoặc thư viện JavaScript.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const slides = Array.from($('stage').children);
  const total = slides.length;
  const viewer = $('viewer'), stage = $('stage'), seek = $('seek');
  const dialog = $('overview'), results = $('results'), search = $('search');
  const clamp = n => Math.max(1, Math.min(total, n));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const body = document.body;
  let current = 1, hideTimer, animation;
  let simulated = false;
  const fromURL = () => clamp(Number(location.hash.match(/^#(?:slide-)?(\d+)$/)?.[1]) || 1);
  const presenting = () => body.classList.contains('presenting');
  const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  const fit = () => {
    const scale = Math.min(viewer.clientWidth / 1920, viewer.clientHeight / 1080);
    stage.style.setProperty('--scale', String(scale));
  };
  new ResizeObserver(fit).observe(viewer);
  window.addEventListener('resize', fit);
  fit();
  $('count').textContent = total;
  seek.max = total;

  function go(number, updateURL = true, animate = true) {
    const page = clamp(number);
    const old = slides[current - 1], next = slides[page - 1];
    if (old !== next) {
      if (old.contains(document.activeElement)) document.activeElement.blur();
      old.classList.remove('active');
      next.classList.add('active');
      if (animation) animation.cancel();
      if (animate && !reduceMotion.matches) {
        animation = next.animate([{opacity:.74}, {opacity:1}], {duration:145, easing:'ease-out'});
      }
    }
    current = page;
    $('current').textContent = page;
    $('prev').disabled = page === 1;
    $('next').disabled = page === total;
    seek.value = page;
    seek.style.setProperty('--pct', (page-1)/(total-1)*100 + '%');
    const label = 'Trang ' + page + ' / ' + total + ' · ' + next.dataset.title;
    seek.setAttribute('aria-valuetext', label);
    $('status').textContent = label;
    document.title = next.dataset.title + ' | Backpropagation trong CNN';
    if (updateURL) history.replaceState(null, '', '#slide-' + page);
  }
  window.addEventListener('hashchange', () => go(fromURL(), false));
  go(fromURL(), false, false);
  $('prev').onclick = () => go(current - 1);
  $('next').onclick = () => go(current + 1);
  $('toc').onclick = () => go(2);
  seek.oninput = () => go(Number(seek.value), true, false);
  seek.onpointermove = e => {
    if (e.pointerType !== 'mouse') return;
    const r = seek.getBoundingClientRect();
    const x = (e.clientX-r.left-6.5) / (r.width-13);
    const page = clamp(1 + Math.round(x*(total-1)));
    const hint = $('hint');
    hint.textContent = page + ' · ' + slides[page-1].dataset.title;
    hint.hidden = false;
    hint.style.left = Math.max(8, Math.min(innerWidth-hint.offsetWidth-8, e.clientX-hint.offsetWidth/2))+'px';
  };
  seek.onpointerleave = () => { $('hint').hidden = true; };

  // Chuyển trang bằng cách nhấp vào vùng chiếu hoặc vuốt ngang.
  let start = null, swallow = false;
  viewer.addEventListener('pointerdown', e => {
    if (!e.isPrimary) { start = null; return; }
    swallow = false;
    start = {x:e.clientX, y:e.clientY, type:e.pointerType};
  });
  viewer.addEventListener('pointercancel', () => { start = null; });
  viewer.addEventListener('pointerup', e => {
    if (!start || start.type === 'mouse') return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > 1.45 * Math.abs(dy) && (window.visualViewport?.scale || 1) < 1.05) {
      swallow = true;
      go(current + (dx > 0 ? -1 : 1));
    }
  });
  viewer.addEventListener('click', e => {
    if (swallow) { swallow = false; e.preventDefault(); return; }
    const link = e.target.closest('a');
    if (link) {
      const href = link.getAttribute('href');
      if (href.startsWith('#slide-') && !(e.ctrlKey || e.metaKey || e.shiftKey)) {
        e.preventDefault();
        go(Number(href.slice(7)));
      }
      return;
    }
    if (e.target.closest('.code') || !getSelection().isCollapsed) return;
    const r = stage.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
      if (presenting()) reveal();
      return;
    }
    if (presenting() && e.clientY > innerHeight-55 && e.pointerType !== 'mouse') {
      reveal(); return;
    }
    go(current + (e.clientX < r.left + r.width*.24 ? -1 : 1));
  });

  // Khi chiếu toàn màn hình, thanh điều khiển tự ẩn.
  function reveal() {
    clearTimeout(hideTimer);
    body.classList.remove('quiet');
    if (!presenting()) return;
    hideTimer = setTimeout(() => {
      if (dialog.open) return;
      if ($('bar').matches(':hover') && matchMedia('(hover:hover)').matches) return;
      body.classList.add('quiet');
    }, 2100);
  }
  function syncFull() {
    const on = Boolean(fullscreenElement() || simulated);
    body.classList.toggle('presenting', on);
    const label = on ? 'Thoát toàn màn hình' : 'Toàn màn hình';
    $('full').setAttribute('aria-label', label);
    $('full').title = label + ' (F)';
    $('full').blur();
    reveal(); fit();
  }
  async function toggleFull() {
    try {
      if (fullscreenElement()) {
        await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else if (simulated) {
        simulated = false;
      } else {
        const root = document.documentElement;
        await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
      }
    } catch {
      // Trình duyệt không hỗ trợ Fullscreen API vẫn có chế độ ẩn thanh công cụ.
      simulated = !fullscreenElement();
    }
    syncFull();
  }
  $('full').onclick = toggleFull;
  document.addEventListener('fullscreenchange', syncFull);
  document.addEventListener('webkitfullscreenchange', syncFull);
  document.addEventListener('pointermove', e => {
    if (presenting() && e.pointerType === 'mouse') reveal();
  });
  $('bar').addEventListener('pointerleave', reveal);
  $('bar').addEventListener('pointerup', e => {
    if (presenting()) {
      setTimeout(() => { if ($('bar').contains(document.activeElement)) document.activeElement.blur(); }, 10);
      reveal();
    }
  });

  // Dựng hình thu nhỏ từ chính nội dung trang để giữ phông và công thức.
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
  const previewObserver = new ResizeObserver(entries => {
    for (const entry of entries) {
      entry.target.style.setProperty('--size', entry.contentRect.width / 1920);
    }
  });
  function fillGrid() {
    slides.forEach((slide, i) => {
      const tile = document.createElement('button'), preview = document.createElement('div');
      const caption = document.createElement('div'), number = document.createElement('b');
      const clone = slide.cloneNode(true);
      clone.removeAttribute('id'); clone.inert = true;
      preview.className = 'preview'; preview.setAttribute('aria-hidden','true');
      preview.append(clone); previewObserver.observe(preview);
      tile.className = 'tile';
      number.textContent = String(i+1).padStart(2,'0');
      caption.className = 'caption';
      caption.append(number, document.createTextNode(slide.dataset.title));
      tile.append(preview, caption);
      tile.dataset.words = normalize(slide.dataset.part+' '+slide.dataset.title);
      tile.onclick = () => { dialog.close(); go(i+1); };
      results.append(tile);
    });
  }
  function showGrid() {
    if (!results.children.length) fillGrid();
    search.value = '';
    filter();
    for (const tile of results.children) tile.removeAttribute('aria-current');
    const selected = results.children[current-1];
    selected.setAttribute('aria-current','page');
    dialog.showModal();
    selected.scrollIntoView({block:'center'});
    if (matchMedia('(pointer:coarse)').matches) search.blur();
  }
  function filter() {
    const q = normalize(search.value.trim());
    let hits = 0;
    Array.from(results.children).forEach((tile,i) => {
      const ok = /^\d+$/.test(q) ? i+1===Number(q) : q.split(/\s+/).every(w => tile.dataset.words.includes(w));
      tile.hidden = !ok; hits += Number(ok);
    });
    $('nothing').hidden = !!hits;
    results.scrollTop = 0;
  }
  $('counter').onclick = $('grid').onclick = showGrid;
  $('close').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target===dialog) dialog.close(); };
  dialog.onclose = reveal;
  search.oninput = filter;
  search.onkeydown = e => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      results.querySelector('.tile:not([hidden])')?.click();
    }
  };

  document.addEventListener('keydown', e => {
    if (dialog.open || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.key===' ' && e.target.closest('a,button') && e.target.matches(':focus-visible')) return;
    switch (e.key.toLowerCase()) {
      case 'arrowright': case 'arrowdown': case 'pagedown': case ' ':
        go(current + (e.shiftKey ? -1 : 1)); break;
      case 'arrowleft': case 'arrowup': case 'pageup': go(current-1); break;
      case 'home': go(1); break;
      case 'end': go(total); break;
      case 'm': go(2); break;
      case 'g': showGrid(); break;
      case 'f': if (!e.repeat) toggleFull(); break;
      case 'escape': if (simulated) toggleFull(); break;
      default: return;
    }
    e.preventDefault();
  });
})();
