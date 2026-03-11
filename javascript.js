
  const body = document.body;
  const lampWrap = document.getElementById('lampWrap');
  const cordWrap = document.getElementById('cordWrap');
  const cordLine = document.getElementById('cordLine');
  const stateText = document.getElementById('stateText');

  let isOn = false;
  let isDragging = false;
  let startY = 0;
  let currentDrag = 0;
  const BASE_CORD_H = 52;
  const TRIGGER_DIST = 38;

  function getClientY(e) {
    return e.touches ? e.touches[0].clientY : e.clientY;
  }

  function onStart(e) {
    e.preventDefault();
    isDragging = true;
    startY = getClientY(e);
    currentDrag = 0;
  }

  function onMove(e) {
    if (!isDragging) return;
    const dy = Math.max(0, Math.min(90, getClientY(e) - startY));
    currentDrag = dy;
    cordLine.style.height = (BASE_CORD_H + dy) + 'px';
  }

  function onEnd() {
    if (!isDragging) return;
    isDragging = false;

    if (currentDrag >= TRIGGER_DIST) {
      toggle();
    }

    // Snap cord back with spring feel
    cordLine.style.transition = 'height 0.3s cubic-bezier(0.34,1.56,0.64,1)';
    cordLine.style.height = BASE_CORD_H + 'px';
    setTimeout(() => { cordLine.style.transition = ''; }, 350);
    currentDrag = 0;
  }

  function toggle() {
    // Flicker effect
    lampWrap.classList.add('flickering');
    setTimeout(() => lampWrap.classList.remove('flickering'), 280);

    isOn = !isOn;

    if (isOn) {
      body.classList.add('lit');
      stateText.textContent = 'ON';
    } else {
      body.classList.remove('lit');
      stateText.textContent = 'OFF';
    }
  }

  // Also allow click on cord
  cordWrap.addEventListener('click', () => {
    if (currentDrag < 5) toggle();
  });

  cordWrap.addEventListener('mousedown', onStart);
  cordWrap.addEventListener('touchstart', onStart, { passive: false });
  window.addEventListener('mousemove', onMove);
  window.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('mouseup', onEnd);
  window.addEventListener('touchend', onEnd);
