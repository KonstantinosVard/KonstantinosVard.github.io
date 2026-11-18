// Reuse the phone directory menu; hide the content while choosing a subsection.
// Choosing an item folds the list back into the pinned parent bar.
export function installMobileSectionNav({ side, title, list, header }) {
  const media = window.matchMedia("(max-width:820px)");
  const spacer = document.createElement("div");
  spacer.className = "side-spacer";
  spacer.setAttribute("aria-hidden", "true");
  side.before(spacer);
  const fold = document.createElement("div");
  fold.className = "side-fold";
  const inner = document.createElement("div");
  inner.className = "side-fold-inner";
  list.before(fold);
  fold.appendChild(inner);
  inner.appendChild(list);
  const content = document.getElementById("panels");

  let mode = "inline", expanded = true, button = null, frame = null;
  let closing = null, cancelPicker = null, previous = null, opener = null;
  const available = () => media.matches && side.getClientRects().length > 0;

  function setExpanded(value) {
    expanded = value;
    side.classList.toggle("is-collapsed", !expanded);
    list.inert = !expanded;
    button?.setAttribute("aria-expanded", String(expanded));
  }

  function undock() {
    mode = "inline";
    side.classList.remove("is-docked");
    spacer.style.height = "0px";
    setExpanded(true);
  }

  function dock() {
    if (mode !== "inline" || !available()) return;
    const style = getComputedStyle(side);
    const margin = (parseFloat(style.marginTop) || 0) + (parseFloat(style.marginBottom) || 0);
    spacer.style.height = `${side.getBoundingClientRect().height + margin}px`;
    mode = "docked";
    side.classList.add("is-docked");
    setExpanded(false);
  }

  function update() {
    frame = null;
    const top = header.getBoundingClientRect().height + 8;
    side.style.setProperty("--section-nav-top", `${top}px`);
    if (mode === "picker") return;
    if (!available()) { undock(); return; }
    if (mode === "inline" && spacer.getBoundingClientRect().top <= top) dock();
    // Once folded, keep the bar stable until the section changes. Phone browser
    // toolbar/keyboard resizes must not repeatedly unfold and redock the tree.
  }

  function schedule() {
    if (frame === null) frame = window.requestAnimationFrame(update);
  }

  function refresh() {
    const resetTransition = mode === "inline";
    if (mode === "docked") setExpanded(false);
    else if (mode === "inline") {
      fold.style.transitionProperty = "none";
      undock();
    }
    button = document.createElement("button");
    button.type = "button";
    button.className = "side-toggle";
    button.textContent = title.querySelector(".side-home")?.textContent || "Sections";
    button.setAttribute("aria-controls", list.id);
    button.setAttribute("aria-expanded", String(expanded));
    button.setAttribute("aria-label", `${button.textContent}: choose a subsection`);
    title.querySelector(".side-toggle")?.remove();
    title.appendChild(button);
    button.addEventListener("click", () => mode === "picker" ? closePicker(true) : openPicker());
    if (resetTransition) {
      fold.getBoundingClientRect();
      fold.style.transitionProperty = "";
    }
    schedule();
  }

  function openPicker(onCancel) {
    if (!media.matches) return;
    if (mode === "picker") {
      if (onCancel) cancelPicker = onCancel;
      setExpanded(true);
      return;
    }
    previous = { mode, expanded, space: spacer.style.height };
    opener = document.activeElement;
    cancelPicker = onCancel;
    document.documentElement.classList.add("section-menu-open");
    content.inert = true;
    content.setAttribute("aria-hidden", "true");
    dock();
    mode = "picker";
    side.classList.add("is-docked");
    setExpanded(false);
    fold.getBoundingClientRect();
    setExpanded(true);
    (list.querySelector("a.active") || list.querySelector("a"))?.focus({ preventScroll: true });
  }

  function closePicker(cancelled = false, immediately = false) {
    if (closing) return closing;
    if (mode !== "picker") return Promise.resolve();
    setExpanded(false);
    fold.getBoundingClientRect();
    const animations = fold.getAnimations();
    const finished = animations.map(animation => animation.finished.catch(() => {}));
    if (immediately) animations.forEach(animation => animation.cancel());
    closing = Promise.all(finished).then(() => {
      document.documentElement.classList.remove("section-menu-open");
      content.inert = false;
      content.removeAttribute("aria-hidden");
      if (cancelled) {
        mode = previous.mode;
        spacer.style.height = previous.space;
        side.classList.toggle("is-docked", mode === "docked");
        setExpanded(previous.expanded);
        cancelPicker?.();
        if (opener?.isConnected) opener.focus({ preventScroll: true });
      } else {
        mode = "docked";
        side.classList.add("is-docked");
        setExpanded(false);
      }
      previous = null;
      cancelPicker = null;
      closing = null;
      schedule();
    });
    return closing;
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mode === "picker") {
      event.preventDefault();
      closePicker(true);
    }
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", () => {
    if (!media.matches) {
      if (mode === "picker") closePicker(true, true).then(() => { undock(); schedule(); });
      else undock();
    }
    schedule();
  }, { passive: true });
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(schedule).observe(header);

  return {
    refresh,
    openPicker,
    isPickerOpen: () => mode === "picker",
    cancelPicker: () => closePicker(true),
    choose(onChoose) { return closePicker().then(onChoose); },
    collapse() {
      dock();
      if (mode !== "docked") return;
      setExpanded(false);
      // A newly selected section needs clearance even when opened from About.
      const minimumSpace = this.contentOffset() + 16;
      if ((parseFloat(spacer.style.height) || 0) < minimumSpace) spacer.style.height = `${minimumSpace}px`;
      schedule();
    },
    contentOffset() {
      if (mode !== "docked") return 0;
      const style = getComputedStyle(side);
      return 8 + title.getBoundingClientRect().height +
        parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) +
        parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    }
  };
}
