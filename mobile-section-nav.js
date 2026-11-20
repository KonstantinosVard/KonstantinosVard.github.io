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

  let mode = "inline", expanded = !media.matches, button = null, frame = null;
  let initialized = false;
  let committingChoice = false;
  let closing = null, cancelPicker = null, previous = null, opener = null;
  let openingAnimation = null;
  let contentFade = null;
  let contentEntrances = [];
  let phoneLayout = media.matches;
  const available = () => media.matches && side.getClientRects().length > 0;
  side.classList.toggle("is-collapsed", !expanded);
  list.inert = !expanded;

  function setExpanded(value) {
    expanded = value;
    side.classList.toggle("is-collapsed", !expanded);
    list.inert = !expanded;
    if (button) {
      const parent = title.querySelector(".side-home")?.textContent || "Sections";
      const path = mode === "picker" && !committingChoice ? parent : title.dataset.path || parent;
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
        const previousHeight = label.getBoundingClientRect().height;
        label.getAnimations().forEach(animation => animation.cancel());
        suffix.getAnimations().forEach(animation => animation.cancel());
        suffix.textContent = nextSuffix;
        if (initialized && media.matches && button.isConnected) {
          const nextHeight = label.getBoundingClientRect().height;
          if (Math.abs(nextHeight - previousHeight) > .5) {
            label.animate([
              { height: `${previousHeight}px` },
              { height: `${nextHeight}px` }
            ], { duration: 220, easing: "cubic-bezier(.4,0,.2,1)" });
          }
          suffix.animate([
            { opacity: 0 },
            { opacity: 1 }
          ], {
            duration: 260,
            delay: nextHeight > previousHeight + .5 ? 220 : 0,
            easing: "cubic-bezier(.22,1,.36,1)",
            fill: "backwards"
          });
        }
      }
      button.setAttribute("aria-expanded", String(expanded));
      button.setAttribute("aria-label", `${path}: choose a subsection`);
    }
  }

  function undock() {
    mode = "inline";
    side.classList.remove("is-docked", "is-over-content");
    spacer.style.height = "0px";
    setExpanded(!media.matches);
  }

  function dock() {
    if (mode !== "inline" || !available()) return;
    // Mount the box in its final appearance. Its scroll transparency transition
    // must not animate from the inline sidebar's transparent background.
    side.style.setProperty("transition-property", "none", "important");
    mode = "docked";
    side.classList.add("is-docked");
    setExpanded(false);
    reserveCompactSpace();
    side.getBoundingClientRect();
    side.style.removeProperty("transition-property");
  }

  function contentOffset() {
    if (mode !== "docked") return 0;
    const style = getComputedStyle(side);
    return 8 + title.getBoundingClientRect().height +
      parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) +
      parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
  }

  function reserveCompactSpace() {
    // The picker overlays About/Contact. Reserving its bar here would push the
    // still-visible outgoing page downward during the fade.
    if (side.parentElement.classList.contains("solo")) {
      spacer.style.height = "0px";
      return;
    }
    const appPadding = parseFloat(getComputedStyle(side.parentElement).paddingTop) || 0;
    const compactSpace = Math.max(0,
      header.getBoundingClientRect().height + contentOffset() + 16 - appPadding);
    if (Math.abs((parseFloat(spacer.style.height) || 0) - compactSpace) > .5) {
      spacer.style.height = `${compactSpace}px`;
    }
  }

  function update() {
    frame = null;
    const top = header.getBoundingClientRect().height + 8;
    if (side.style.getPropertyValue("--section-nav-top") !== `${top}px`) {
      side.style.setProperty("--section-nav-top", `${top}px`);
    }
    if (mode === "picker") {
      side.classList.remove("is-over-content");
      return;
    }
    if (!available()) { undock(); return; }
    if (mode === "inline") dock();
    reserveCompactSpace();
    side.classList.toggle("is-over-content", mode === "docked" &&
      content.getBoundingClientRect().top < side.getBoundingClientRect().bottom - 8);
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
      button.addEventListener("click", () => {
        if (mode !== "picker") { openPicker(); return; }
        const highlighted = list.querySelector("a.active") || list.querySelector("a");
        if (highlighted) highlighted.click();
        else closePicker(true);
      });
    }
    setExpanded(expanded);
    if (resetTransition) {
      fold.getBoundingClientRect();
      fold.style.transitionProperty = "";
    }
    schedule();
  }

  function animateOpening(target = side) {
    openingAnimation?.cancel();
    openingAnimation = target.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 300, easing: "ease"
    });
  }

  function openPicker(onCancel) {
    if (!media.matches) return;
    if (mode === "picker") {
      if (onCancel) cancelPicker = onCancel;
      setExpanded(true);
      animateOpening(fold);
      return;
    }
    previous = { mode, expanded, space: spacer.style.height };
    opener = document.activeElement;
    cancelPicker = onCancel;
    const fadeContent = initialized && getComputedStyle(content).visibility !== "hidden";
    const contentOpacity = getComputedStyle(content).opacity;
    if (fadeContent) {
      // A same-section reveal can still be fading in. Freeze entrance effects
      // so they cannot brighten the content while the menu fades it out.
      contentEntrances = content.getAnimations({ subtree: true }).filter(animation =>
        animation.playState === "running" &&
        animation.effect?.target?.matches(".panel, .panel-head, .card, .about-grid > *, .terminal, .contact-layout > *") &&
        animation.effect.getKeyframes().some(frame => frame.opacity !== undefined));
      contentEntrances.forEach(animation => animation.pause());
    }
    document.documentElement.classList.add("section-menu-open");
    content.inert = true;
    content.setAttribute("aria-hidden", "true");
    if (fadeContent) {
      content.style.visibility = "visible";
      const fade = content.animate([{ opacity: contentOpacity }, { opacity: 0 }], {
        duration: 300, easing: "ease"
      });
      contentFade = fade;
      fade.finished.then(() => {
        if (contentFade !== fade) return;
        content.style.removeProperty("visibility");
        contentEntrances.forEach(animation => animation.cancel());
        contentEntrances = [];
        contentFade = null;
      }).catch(() => {});
    }
    dock();
    mode = "picker";
    side.classList.remove("is-over-content");
    side.classList.add("is-docked");
    setExpanded(false);
    fold.getBoundingClientRect();
    setExpanded(true);
    animateOpening(previous.mode === "docked" ? fold : side);
    (list.querySelector("a.active") || list.querySelector("a"))?.focus({ preventScroll: true });
  }

  function closePicker(cancelled = false, immediately = false) {
    if (closing) return closing;
    if (mode !== "picker") return Promise.resolve();
    if (openingAnimation?.effect?.target === fold) {
      // Hand off the current opacity instead of finishing the opening fade
      // after the list has already folded shut.
      const opacity = getComputedStyle(fold).opacity;
      fold.style.transitionProperty = "grid-template-rows";
      fold.style.opacity = opacity;
      openingAnimation.cancel();
      openingAnimation = null;
      fold.getBoundingClientRect();
      fold.style.transitionProperty = "";
    }
    setExpanded(false);
    fold.style.opacity = "";
    fold.getBoundingClientRect();
    const animations = fold.getAnimations().filter(animation =>
      animation.transitionProperty === "grid-template-rows" || animation.transitionProperty === "opacity");
    const finished = animations.map(animation => animation.finished.catch(() => {}));
    if (immediately) animations.forEach(animation => animation.cancel());
    closing = Promise.all(finished).then(() => {
      contentFade?.cancel();
      contentFade = null;
      content.style.removeProperty("visibility");
      contentEntrances.forEach(animation => animation.cancel());
      contentEntrances = [];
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
      committingChoice = false;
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
    const layoutChanged = phoneLayout !== media.matches;
    phoneLayout = media.matches;
    if (layoutChanged && mode !== "picker") {
      fold.style.transitionProperty = "none";
      undock();
      update();
      fold.getBoundingClientRect();
      fold.style.transitionProperty = "";
      return;
    }
    if (!media.matches) {
      if (mode === "picker") closePicker(true, true).then(() => { undock(); schedule(); });
      else undock();
    }
    schedule();
  }, { passive: true });
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    observer.observe(title);
  }

  return {
    initialize() {
      update();
      // Commit the closed geometry with transitions disabled before showing it.
      fold.getBoundingClientRect();
      if (available() && mode !== "picker") animateOpening();
      side.removeAttribute("data-nav-initializing");
      initialized = true;
    },
    refresh,
    openPicker,
    isPickerOpen: () => mode === "picker",
    isClosing: () => closing !== null,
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
    choose(onChoose, path) {
      if (path) title.dataset.path = path;
      committingChoice = true;
      return closePicker().then(onChoose);
    },
    collapse() {
      dock();
      if (mode !== "docked") return;
      setExpanded(false);
      reserveCompactSpace();
      schedule();
    },
    contentOffset
  };
}
