(() => {
  const cursor = document.createElement('span');
  cursor.className = 'learn-cursor';
  cursor.textContent = 'Learn more';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.hidden = true;
  document.body.append(cursor);

  let surface;
  const hide = () => {
    surface?.classList.remove('has-learn-cursor');
    surface = undefined;
    cursor.hidden = true;
  };

  document.addEventListener('pointermove', event => {
    const target = event.target.closest('[data-learn-cursor]');
    const control = event.target.closest('a, button, input, summary');
    if (event.pointerType !== 'mouse' || event.buttons || !target || (control && control !== target)) {
      hide();
      return;
    }
    if (target !== surface) {
      hide();
      surface = target;
      surface.classList.add('has-learn-cursor');
    }
    cursor.style.left = Math.max(31, Math.min(innerWidth - 31, event.clientX)) + 'px';
    cursor.style.top = Math.max(31, Math.min(innerHeight - 31, event.clientY)) + 'px';
    cursor.hidden = false;
  });
  document.documentElement.addEventListener('pointerleave', hide);
  for (const event of ['pointerdown', 'click', 'keydown', 'scroll']) {
    document.addEventListener(event, hide, { capture: true, passive: true });
  }
  window.addEventListener('blur', hide);
})();
