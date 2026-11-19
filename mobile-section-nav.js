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
  let openingAnimation = null;
  const available = () => media.matches && side.getClientRects().length > 0;

  function setExpanded(value) {
    expanded = value;
    side.classList.toggle("is-collapsed", !expanded);
    list.inert = !expanded;
    if (button) {
      const parent = title.querySelector(".side-home")?.textContent || "Sections";
      const path = mode === "picker" ? parent : title.dataset.path || parent;
      let label = button.querySelector(".side-path");
      if (!label) {
        label = document.createElement("span");
        label.className = "side-path";
        button.replaceChildren(label);
      }
      let parentLabel = label.querySelector(".side-path-parent");
      let suffix = label.querySelector(".side-path-suffix");
      if (!parentLabel) {
        parentLabel = document.createElement("span");
        parentLabel.className = "side-path-parent";
        suffix = document.createElement("span");
        suffix.className = "side-path-suffix";
        label.replaceChildren(parentLabel, suffix);
      }
      parentLabel.textContent = parent;
      const nextSuffix = path.startsWith(parent) ? path.slice(parent.length) : "";
      if (suffix.textContent !== nextSuffix) {
        suffix.getAnimations().forEach(animation => animation.cancel());
        suffix.textContent = nextSuffix;
        if (media.matches && button.isConnected) {
          suffix.animate([
            { opacity: 0 },
            { opacity: 1 }
          ], { duration: 260, easing: "cubic-bezier(.22,1,.36,1)" });
        }
      }
      button.setAttribute("aria-expanded", String(expanded));
      button.setAttribute("aria-label", `${path}: choose a subsection`);
    }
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
    if (!button?.isConnected) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "side-toggle";
      button.textContent = title.querySelector(".side-home")?.textContent || "Sections";
      button.setAttribute("aria-controls", list.id);
      title.appendChild(button);
      button.addEventListener("click", () => mode === "picker" ? closePicker(true) : openPicker());
    }
    setExpanded(expanded);
    if (resetTransition) {
      fold.getBoundingClientRect();
      fold.style.transitionProperty = "";
    }
    schedule();
  }

  function animateOpening() {
    openingAnimation?.cancel();
    openingAnimation = side.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 300, easing: "cubic-bezier(.22,1,.36,1)"
    });
  }

  function openPicker(onCancel) {
    if (!media.matches) return;
    if (mode === "picker") {
      if (onCancel) cancelPicker = onCancel;
      setExpanded(true);
      animateOpening();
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
    animateOpening();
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
    leave(onLeave) {
      if (mode !== "picker") return Promise.resolve().then(onLeave);
      const fade = side.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 200, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards"
      });
      return Promise.all([closePicker(true), fade.finished.catch(() => {})])
        .then(onLeave)
        .finally(() => fade.cancel());
    },
    choose(onChoose) { return closePicker().then(onChoose); },
    collapse() {
      dock();
      if (mode !== "docked") return;
      setExpanded(false);
      // Replace the full tree's reserved space with only the compact bar's
      // clearance. The app padding already accounts for the main header.
      const appPadding = parseFloat(getComputedStyle(side.parentElement).paddingTop) || 0;
      const compactSpace = Math.max(0,
        header.getBoundingClientRect().height + this.contentOffset() + 16 - appPadding);
      spacer.style.height = `${compactSpace}px`;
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
