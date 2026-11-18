// Gentle easing for stepped wheels, including narrow desktop preview windows.
// Touch and fine trackpad input stay native, regardless of viewport width.
export function installWheelEasing(doc = document, win = window) {
  let scroller = null;
  let destination = 0;
  let frame = null;
  let lastTime = 0;
  let savedBehavior = "";
  let lastSteppedInput = -Infinity;

  function cancel() {
    if (frame !== null) win.cancelAnimationFrame(frame);
    if (scroller) scroller.style.scrollBehavior = savedBehavior;
    frame = null;
    scroller = null;
  }

  function tick(now) {
    if (!scroller?.isConnected) { cancel(); return; }
    destination = Math.max(0, Math.min(destination,
      scroller.scrollHeight - scroller.clientHeight));
    const remaining = destination - scroller.scrollTop;
    if (Math.abs(remaining) < 0.5) {
      scroller.scrollTop = destination;
      cancel();
      return;
    }
    const elapsed = Math.max(1, Math.min(now - lastTime, 40));
    lastTime = now;
    scroller.scrollTop += remaining * (1 - Math.exp(-elapsed / 45));
    frame = win.requestAnimationFrame(tick);
  }

  doc.addEventListener("wheel", event => {
    const now = win.performance.now();
    // Wheels can emit fractional pixels (especially with browser/OS scaling).
    // Keep smaller follow-up events in the same burst animated as well.
    const steppedInput = event.deltaMode !== 0 || Math.abs(event.deltaY) >= 12;
    if (steppedInput && event.deltaY) lastSteppedInput = now;
    const finePixelInput = event.deltaMode === 0 && !steppedInput &&
      now - lastSteppedInput > 180;
    if (!event.cancelable || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || finePixelInput ||
        event.target.closest("input, textarea, select, [contenteditable]")) {
      cancel();
      return;
    }

    // Find the nearest container that can scroll in the requested direction.
    // Let the browser handle chaining if no such container is available.
    let target = event.target;
    while (target && target !== doc.body && target !== doc.documentElement) {
      const style = win.getComputedStyle(target);
      const max = target.scrollHeight - target.clientHeight;
      if (/^(auto|scroll)$/.test(style.overflowY) && max > 1 &&
          (event.deltaY > 0 ? target.scrollTop < max - 0.5 : target.scrollTop > 0.5)) break;
      target = target.parentElement;
    }
    if (!target || target === doc.body || target === doc.documentElement) {
      target = doc.scrollingElement || doc.documentElement;
      const max = target.scrollHeight - target.clientHeight;
      if (max <= 1 || (event.deltaY > 0 ? target.scrollTop >= max - 0.5 : target.scrollTop <= 0.5)) {
        cancel();
        return;
      }
    }

    const lineHeight = Number.parseFloat(win.getComputedStyle(target).lineHeight) || 20;
    const delta = event.deltaY * (event.deltaMode === 1 ? lineHeight :
      event.deltaMode === 2 ? target.clientHeight : 1);
    if (scroller !== target) {
      cancel();
      scroller = target;
      destination = target.scrollTop;
      savedBehavior = target.style.scrollBehavior;
      // Avoid stacking native smooth scrolling on top of the frame-by-frame easing.
      target.style.scrollBehavior = "auto";
    }
    destination = Math.max(0, Math.min(destination + delta,
      target.scrollHeight - target.clientHeight));
    event.preventDefault();
    if (frame === null) {
      lastTime = win.performance.now();
      frame = win.requestAnimationFrame(tick);
    }
  }, { passive: false });

  // Direct interaction always takes priority over an unfinished wheel animation.
  doc.addEventListener("pointerdown", cancel, { passive: true });
  doc.addEventListener("touchstart", cancel, { passive: true });
  doc.addEventListener("keydown", cancel);
  win.addEventListener("blur", cancel);
  return cancel;
}
