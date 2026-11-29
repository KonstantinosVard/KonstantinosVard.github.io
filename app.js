// Question-answering lives in its own modules so it can grow without bloating
// this file: qa-data.js (the Q&A entries) + qa-engine.js (the search model).
// The model loads separately in a worker; the page imports only its UI bridge.
import { answer, prepareBot, subscribeBotStatus } from "./qa-client.js";
import { COMMANDS, CONTACT, buildCommandIndex } from "./commands.js";
import { installWheelEasing } from "./wheel-scroll.js";
import { installMobileSectionNav } from "./mobile-section-nav.js?v=nav-init-1";

// Start the first entrance only after the local text fonts are decoded.
// Failed font requests settle too, so a missing file cannot block navigation.
if (document.fonts) {
  await Promise.allSettled([
    '400 16px "Inter"', '600 16px "Space Grotesk"', '400 16px "JetBrains Mono"'
  ].map(font => document.fonts.load(font)));
}

(() => {
  "use strict";
  document.getElementById("year").textContent = new Date().getFullYear();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const stopWheelEasing = installWheelEasing();

  /* ---------- structure ---------- */
  const SECTIONS = {
    about:      { title: "About",      items: [{ id:"about", label:"About me", icon:"fa-user" }] },
    experience: { title: "Experience", items: [
      { id:"medlab", label:"Machine Learning Engineer · MedLab", icon:"fa-laptop-medical" },
      { id:"research-chemist", label:"Research Chemist", icon:"fa-flask" },
      { id:"publications", label:"Publications", icon:"fa-feather-pointed" },
      { id:"theses", label:"Theses", icon:"fa-file-lines" }]},
    education:  { title: "Education", items: [
      { id:"masters-cs", label:"MSc in Data Science", icon:"fa-laptop-code" },
      { id:"masters-chem", label:"MSc in Chemistry", icon:"fa-atom" },
      { id:"bachelor", label:"BSc Chemistry", icon:"fa-graduation-cap" },
      { id:"certifications", label:"Certifications", icon:"fa-certificate" },
      { id:"additional-courses", label:"Additional Courses", icon:"fa-book-open" }]},
    projects:   { title: "Projects", items: [
      { id:"machine-learning", label:"Machine Learning", icon:"fa-brain" },
      { id:"algorithms-optimization", label:"Algorithms & Optimization", icon:"fa-diagram-project" },
      { id:"data-systems", label:"Data Systems", icon:"fa-database" },
      { id:"scientific-computing", label:"Scientific Computing", icon:"fa-flask" }]},
    life:       { title: "Life", items: [
      { id:"rowing", label:"Rowing", icon:"fa-water" },
      { id:"science", label:"Science & Data", icon:"fa-atom" },
      { id:"active", label:"Staying Active", icon:"fa-person-biking" },
      { id:"music", label:"Music", icon:"fa-guitar" },
      { id:"homelab", label:"Homelab", icon:"fa-server" }]},
    contact:    { title: "Contact", items: [{ id:"contact", label:"Get in touch", icon:"fa-paper-plane" }] }
  };
  const PANEL_TO_SECTION = {};
  Object.entries(SECTIONS).forEach(([s, v]) => v.items.forEach(it => PANEL_TO_SECTION[it.id] = s));

  /* Build the `cat` file map from the panels themselves, so the text shown by
     `cat section/id.txt` always matches the page. Title + the head subtitle
     (falling back to the first intro/body paragraph). Each panel provides one file. */
  const SECTION_FILES = {};
  document.querySelectorAll(".panel").forEach(panel => {
    const id = panel.id.replace(/^panel-/, "");
    const section = panel.dataset.section;
    if (!section) return;
    const norm = s => (s || "").replace(/\s+/g, " ").trim();
    const title = norm(panel.querySelector(".panel-head h2")?.textContent) || id;
    let sub = norm(panel.querySelector(".panel-head-copy > p")?.textContent);
    if (!sub) sub = norm(panel.querySelector(".card p, p")?.textContent);
    let text = sub ? title + " — " + sub : title;
    if (id === "about") {
      // the About panel has no head subtitle; give it a proper one-liner.
      text = "Konstantinos Vardakas — Data Scientist & Machine Learning Engineer, with roots in chemistry.";
    }
    SECTION_FILES[section + "/" + id] = text;
  });

  const panels = [...document.querySelectorAll(".panel")];
  const sideList = document.getElementById("sideList");
  const sideTitle = document.getElementById("sideTitle");
  const side = document.getElementById("side");
  const topLinks = [...document.querySelectorAll("#navLinks a[data-section]")];
  const highlightSection = section => {
    topLinks.forEach(link => link.classList.toggle("active", link.dataset.section === section));
  };
  const mobileSectionNav = installMobileSectionNav({
    side, title: sideTitle, list: sideList, header: document.getElementById("nav")
  });

  /* ---------- sidebar render ---------- */
  function renderSide(section, activeId) {
    const sec = SECTIONS[section];
    const rootId = sec.items[0].id;
    const home = document.createElement("a");
    home.className = "side-home";
    home.href = "#" + rootId;
    home.setAttribute("aria-label", sec.title);
    home.innerHTML = `<span class="tilde">~/</span>${section}`;
    sideTitle.querySelector(".side-home")?.remove();
    sideTitle.prepend(home);
    sideTitle.dataset.path = document.getElementById("panel-" + activeId)
      ?.querySelector(".eyebrow")?.textContent.trim() || `~/${section}/${activeId}`;
    sideList.innerHTML = "";
    sec.items.forEach(it => {
      if (it.hidden) return;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + it.id;
      a.innerHTML = `<i class="fas ${it.icon}"></i><span>${it.label}</span>`;
      a.setAttribute("aria-label", it.label);
      a.title = it.label;
      if (it.id === activeId) a.classList.add("active");
      li.appendChild(a);
      sideList.appendChild(li);
    });
    /* hide sidebar entirely for single-panel sections on desktop? keep for consistency */
    side.style.visibility = sec.items.length ? "visible" : "hidden";
    mobileSectionNav.refresh();
  }

  /* ---------- panel switch ---------- */
  let current = null;
  let navigationRequest = 0;
  let panelAnimations = [];
  /* assigned by the terminal block; lets show() clear the terminal on returning to ~/about */
  let resetTerminal = null;

  // Keep existing bookmarks to the former overview pages working.
  const LEGACY_ROUTES = {
    "publications-theses": "publications",
    "experience-overview": "medlab",
    "education-overview": "masters-cs",
    "projects-overview": "machine-learning",
    "proj-ml": "machine-learning",
    "proj-ai": "algorithms-optimization",
    "proj-opt": "algorithms-optimization",
    "proj-cdm": "data-systems",
    "proj-chem": "scientific-computing",
    "life-overview": "rowing"
  };

  function scrollToPanelContent() {
    stopWheelEasing();
    mobileSectionNav.collapse();
    const pane = document.getElementById("panels");
    const header = document.getElementById("nav");
    const clearance = header.getBoundingClientRect().height + mobileSectionNav.contentOffset() + 16;
    const panelTop = pane.getBoundingClientRect().top;
    const top = window.scrollY + panelTop - clearance;
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
  }

  function animatePanelEntrance(target, id, moveToContent) {
    panelAnimations.forEach(animation => animation.cancel());
    panelAnimations = [];
    // Keep the requested tab motion independent of the global CSS duration reset.
    // Retain the transform layer after settling to avoid a text rasterization switch.
    const units = [...target.querySelectorAll(
      ":scope > .panel-head, :scope > .card, .grid-2 > .card, " +
      ".about-grid > *, :scope > .terminal, .contact-layout > *")];
    panelAnimations = (units.length ? units : [target]).map((el, k) => {
      return el.animate([
        { opacity: 0, transform: "translate3d(0,10px,0)" },
        { opacity: 1, transform: "translate3d(0,0,0)" }
      ], {
        duration: moveToContent ? 240 : 320,
        delay: moveToContent ? 0 : id === "about" ? (el.id === "terminal" ? 55 : 0) : Math.min(k * 55, 220),
        easing: "ease-out",
        fill: "both"
      });
    });
  }

  function show(id, push, scrollToContent = false, { revealCurrent = false } = {}) {
    id = LEGACY_ROUTES[id] || id;
    const target = document.getElementById("panel-" + id);
    if (!target) return;
    if (push && "#" + id !== location.hash) history.pushState(null, "", "#" + id);
    highlightSection(PANEL_TO_SECTION[id]);
    const moveToContent = scrollToContent && window.matchMedia("(max-width:820px)").matches;
    if (id === current) {
      renderSide(PANEL_TO_SECTION[id], id);
      if (moveToContent) {
        panelAnimations.forEach(animation => animation.cancel());
        panelAnimations = [target.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 300, easing: "ease"
        })];
      } else if (revealCurrent) {
        animatePanelEntrance(target, id, false);
      }
      return;
    }
    stopWheelEasing();
    const section = PANEL_TO_SECTION[id];
    panels.forEach(p => p.classList.remove("active"));
    target.classList.add("active");
    current = id;
    renderSide(section, id);

    /* solo sections (single visible panel): hide sidebar, full width */
    const visibleCount = SECTIONS[section].items.filter(it => !it.hidden).length;
    const solo = visibleCount < 2;
    document.querySelector(".app").classList.toggle("solo", solo);
    if (!solo && window.matchMedia("(max-width:820px)").matches) mobileSectionNav.collapse();

    animatePanelEntrance(target, id, moveToContent);

    /* returning to ~/about: reset the terminal to a clean slate */
    if (id === "about" && typeof resetTerminal === "function") resetTerminal();

    const pane = document.getElementById("panels");
    const scroller = getComputedStyle(pane).overflowY === "auto" ? pane : window;
    if (moveToContent) scrollToPanelContent();
    else scroller.scrollTo({ top: 0, behavior: push ? "smooth" : "auto" });
  }

  /* ---------- routing ---------- */
  function restoreSelectedSection(request) {
    if (request !== navigationRequest) return;
    renderSide(PANEL_TO_SECTION[current], current);
    highlightSection(PANEL_TO_SECTION[current]);
    history.replaceState(null, "", "#" + current);
  }

  function route(revealCurrent = false) {
    const request = ++navigationRequest;
    if (mobileSectionNav.isPickerOpen()) {
      mobileSectionNav.leave(() => { if (request === navigationRequest) route(true); });
      return;
    }
    const hashId = location.hash.slice(1);
    const menu = SECTIONS[hashId];
    const choices = menu?.items?.filter(item => !item.hidden);
    if (choices?.length > 1) {
      show(choices[0].id, false);
      if (window.matchMedia("(max-width:820px)").matches) {
        mobileSectionNav.openPicker(() => restoreSelectedSection(request));
      }
      return;
    }
    const id = LEGACY_ROUTES[hashId] || hashId;
    if (LEGACY_ROUTES[hashId]) history.replaceState(null, "", "#" + id);
    show(PANEL_TO_SECTION[id] ? id : "about", false, false, { revealCurrent });
  }
  window.addEventListener("popstate", () => route());
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hashId = a.getAttribute("href").slice(1);
    const id = LEGACY_ROUTES[hashId] || hashId;
    if (!PANEL_TO_SECTION[id]) return;
    e.preventDefault();
    const request = ++navigationRequest;
    const section = PANEL_TO_SECTION[id];
    if (topLinks.includes(a)) highlightSection(section);
    const multiple = SECTIONS[section].items.filter(item => !item.hidden).length > 1;
    if (window.matchMedia("(max-width:820px)").matches && topLinks.includes(a) && multiple) {
      stopWheelEasing();
      const openRequestedMenu = () => {
        if (request !== navigationRequest) return;
        highlightSection(section);
        const activeId = PANEL_TO_SECTION[current] === section ? current : id;
        renderSide(section, activeId);
        if (location.hash !== "#" + section) history.pushState(null, "", "#" + section);
        mobileSectionNav.openPicker(() => restoreSelectedSection(request));
      };
      if (mobileSectionNav.isClosing()) mobileSectionNav.cancelPicker().then(openRequestedMenu);
      else openRequestedMenu();
      return;
    }
    if (sideList.contains(a) && mobileSectionNav.isPickerOpen()) {
      const path = document.getElementById("panel-" + id)
        ?.querySelector(".eyebrow")?.textContent.trim() || `~/${section}/${id}`;
      mobileSectionNav.choose(() => {
        if (request === navigationRequest) show(id, true, true);
      }, path);
      return;
    }
    if (mobileSectionNav.isPickerOpen()) {
      mobileSectionNav.leave(() => {
        if (request === navigationRequest) show(id, true, false, { revealCurrent: true });
      });
      return;
    }
    show(id, true, sideList.contains(a));
  });

  route();
  mobileSectionNav.initialize();
  document.querySelector("footer").removeAttribute("data-initializing");
  window.gotoPanel = show;


  /* ================= terminal chatbot (about Kostas only) ================= */
  const termBody = document.getElementById("termBody");
  const termInput = document.getElementById("termInput");
  if (termBody && termInput) {
    const PS1 = '<span class="u">visitor@kvardakas</span>:<span class="p">~/about</span>$ ';

    /* Q&A data + search engine now live in qa-data.js / qa-engine.js (answer is imported above). */
    /* Built-in commands live in commands.js; build the name+alias lookup once. */
    const COMMAND_INDEX = buildCommandIndex();

    const termRow = document.getElementById("termRow");
    const termWelcome = termBody.querySelector(".term-welcome");
    const terminal = document.getElementById("terminal");
    const termPrompt = termRow.querySelector(".ps1");
    function fitTerminalInput() {
      const promptWidth = termPrompt.getBoundingClientRect().width;
      if (!promptWidth) return;
      const atBottom = termBody.scrollHeight - termBody.scrollTop - termBody.clientHeight < 8;
      // Indent only the first visual line; continuation lines use the full width.
      termInput.style.textIndent = `${promptWidth + 6}px`;
      termInput.style.height = "auto";
      termInput.style.height = `${termInput.scrollHeight}px`;
      if (atBottom) termBody.scrollTop = termBody.scrollHeight;
    }
    if (typeof ResizeObserver !== "undefined") {
      const inputObserver = new ResizeObserver(fitTerminalInput);
      inputObserver.observe(termBody);
      inputObserver.observe(termPrompt);
    }
    fitTerminalInput();
    const botStatus = document.getElementById("botStatus");
    let botPreparation = { state: "idle", readiness: 0 };
    subscribeBotStatus(({ state, message, readiness }) => {
      botPreparation = { state, readiness };
      if (!botStatus) return;
      botStatus.dataset.state = state;
      botStatus.textContent = message;
    });

    const startBot = () => {
      const prepare = () => { prepareBot().catch(error => console.warn("Chatbot preparation failed:", error)); };
      if ("requestIdleCallback" in window) window.requestIdleCallback(prepare, { timeout: 1500 });
      else window.setTimeout(prepare, 300);
    };
    if (document.readyState === "complete") startBot();
    else window.addEventListener("load", startBot, { once: true });
    const print = (html, cls) => {
      const div = document.createElement("div");
      div.className = "term-line" + (cls ? " " + cls : "");
      div.innerHTML = html;
      termBody.insertBefore(div, termRow);
      termBody.scrollTop = termBody.scrollHeight;
      return div;
    };

    const esc = t => t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    const linkify = t => esc(t)
      .replace(/(kostasvard98@gmail\.com)/g, '<a href="mailto:$1">$1</a>')
      .replace(/((?:github|linkedin)\.com\/[\w\/\-]+)/g, '<a href="https://$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(→ cd [\w\/\-]+)/g, '<span class="u">$1</span>');

    let typing = false, finishTyping = null;
    let cancelPendingAnswer = null;
    function typeOut(text, done, fromBot = false) {
      typing = true;
      const marker = fromBot
        ? '<span class="bot-mark" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2.5v2M8 2.5h4"/><rect x="4" y="5" width="12" height="11" rx="3"/><circle cx="8" cy="9.5" r=".7" fill="currentColor" stroke="none"/><circle cx="12" cy="9.5" r=".7" fill="currentColor" stroke="none"/><path d="M8 12.5h4"/></svg></span>'
        : "";
      const line = print("", fromBot ? "sys bot" : "sys");
      let i = 0, timer = null;
      const finish = () => {
        clearTimeout(timer);
        line.innerHTML = marker + linkify(text);
        termBody.scrollTop = termBody.scrollHeight;
        typing = false; finishTyping = null;
        done && done();
      };
      finishTyping = finish;
      const step = () => {
        // Reveal a few whole words at a steady pace, like streamed chat output.
        const chunk = text.slice(i).match(/^(?:\s*\S+){1}\s*/u)?.[0] || text.slice(i);
        i += chunk.length;
        line.innerHTML = marker + linkify(text.slice(0, i)) +
          (i < text.length ? '<span class="stream-cursor" aria-hidden="true"></span>' : "");
        termBody.scrollTop = termBody.scrollHeight;
        if (i < text.length) timer = setTimeout(step, 40);
        else finish();
      };
      step();
      return line;
    }

    const PATHS = {};
    Object.entries(SECTIONS).forEach(([sec, v]) => {
      v.items.forEach(it => {
        PATHS[sec + "/" + it.id] = it.id;
        PATHS[it.id] = it.id;
      });
      PATHS[sec] = v.items[0].id;
    });
    Object.entries(LEGACY_ROUTES).forEach(([oldId, id]) => {
      if (PANEL_TO_SECTION[id] !== "projects") return;
      PATHS[oldId] = id;
      PATHS["projects/" + oldId] = id;
      SECTION_FILES["projects/" + oldId] = SECTION_FILES["projects/" + id];
    });

    /* when a command wants to navigate, we ask first; this holds the answer we're waiting for */
    let pendingConfirm = null;

    async function run(raw) {
      const input = raw.trim();

      /* ---- answering a pending "(Y/n)" confirmation ---- */
      if (pendingConfirm) {
        const { id, display, line, base } = pendingConfirm;
        pendingConfirm = null;
        terminal.classList.remove("confirming");
        /* write the final answer inline on the question line (no caret) */
        if (line) line.innerHTML = esc(base) + '<span class="cmd">' + esc(raw.trim()) + "</span>";
        const ans = input.toLowerCase();
        // capital Y is the default: empty input (just Enter) or y/yes accepts.
        if (ans === "" || ans === "y" || ans === "yes") {
          typeOut("→ " + display, () => show(id, true));
        } else {
          typeOut("cancelled — staying in ~/about.");
        }
        return;
      }

      print(PS1 + '<span class="cmd">' + esc(input) + "</span>");

      if (!input) return;
      const [cmd, ...rest] = input.split(/\s+/);
      const arg = rest.join(" ").replace(/^~\/?/, "").replace(/\/+$/, "");
      /* ---- built-in commands (see commands.js) ---- */
      const cmdDef = COMMAND_INDEX[cmd.toLowerCase()];
      if (cmdDef) {
        /* context handed to each command: pure data + small helpers, no DOM */
        const ctx = {
          arg, args: rest, rawInput: input,
          dirs: () => Object.keys(SECTIONS),
          listDir: name => {
            const sec = SECTIONS[name];
            return sec ? sec.items.filter(it => !it.hidden).map(it => it.id) : null;
          },
          resolve: path => {
            const id = PATHS[path];
            if (!id) return null;
            const sec = PANEL_TO_SECTION[id];
            const display = "~/" + sec + "/" + id;
            return { id, display };
          },
          files: SECTION_FILES,
          contact: CONTACT
        };

        const result = cmdDef.run(ctx);
        if (result != null) {
          /* normalize: a bare string is just text; otherwise {text, then} */
          const out = typeof result === "string" ? { text: result } : result;
          const then = out.then;

          /* perform any side effect the command asked for */
          const doThen = () => {
            if (!then) return;
            if (then.type === "nav") {
              /* ask before moving, then hide the bottom prompt and let the user
                 answer "inline" on the question line. hide the row up-front (no
                 flicker); arm the answer + caret once the question finishes typing. */
              const sec = PANEL_TO_SECTION[then.id];
              const display = "~/" + sec + "/" + then.id;
              const base = "Move to " + display + "? (Y/n) ";
              terminal.classList.add("confirming");
              const qline = typeOut(base.trimEnd(), () => {
                pendingConfirm = { id: then.id, display, line: qline, base };
                qline.innerHTML = esc(base) + '<span class="cursor"></span>';
                termInput.value = "";
                termInput.focus();
              });
            } else if (then.type === "clear") {
              [...termBody.children].forEach(c => { if (c !== termRow) c.remove(); });
            }
          };

          if (out.text != null && out.text !== "") typeOut(out.text, doThen);
          else doThen();
          return;
        }
        /* result == null → command declined; fall through to the model */
      }

      /* ---- nothing matched: ask the local AI model ---- */
      {
        const waitingMessages = [
          "One sec, Konstantinos is wiring up the bot...",
          "Let the bot have a sip of coffee first...",
          "Konstantinos is finding the bot's power switch...",
          "The bot is stretching its neurons...",
          "One moment, the bot is putting its thinking hat on...",
          "Konstantinos is giving the bot a quick pep talk..."
        ];
        if (botPreparation.state !== "ready") {
          if (botPreparation.state === "error") {
            prepareBot().catch(error => console.warn("Chatbot preparation failed:", error));
          }
          const message = waitingMessages[Math.floor(Math.random() * waitingMessages.length)];
          typeOut(`${message} (≈${botPreparation.readiness}% ready)\nYou can use commands in the meantime. Ask your question again when the chatbot is ready.`, undefined, true);
          return;
        }

        let thinkingLabel = "checking my notes";
        let thinkingFrame = 0;
        const statusLine = print(thinkingLabel, "sys");
        let startedAt = Date.now();
        let progressMessage = "";
        let cancelled = false;

        const renderThinking = () => {
          const elapsed = Math.floor((Date.now() - startedAt) / 1000);
          let message = thinkingLabel + ".".repeat(thinkingFrame);
          if (elapsed >= 4) {
            message += ` · ${elapsed}s · ${progressMessage || "Still working on your question..."}`;
          }
          if (elapsed >= 12) {
            message += " Still here! You can keep browsing while I work.";
          }
          statusLine.textContent = message;
          termBody.scrollTop = termBody.scrollHeight;
        };
        renderThinking();

        const thinkingTimer = window.setInterval(() => {
          thinkingFrame = (thinkingFrame + 1) % 4;
          renderThinking();
        }, 450);

        const updateStatus = message => {
          if (cancelled) return;
          progressMessage = message;
          renderThinking();
        };
        const cancelThisAnswer = () => {
          cancelled = true;
          window.clearInterval(thinkingTimer);
          statusLine.remove();
        };
        cancelPendingAnswer = cancelThisAnswer;

        termInput.disabled = true;
        termRow.setAttribute("aria-busy", "true");
        termRow.style.opacity = ".45";

        try {
          const response = await answer(input, updateStatus);
          if (cancelled) return;
          if (response.askKonstantinos) {
            thinkingLabel = "asking Konstantinos";
            thinkingFrame = 0;
            startedAt = Date.now();
            progressMessage = "";
            renderThinking();
            await new Promise(resolve => window.setTimeout(resolve, 1500));
            if (cancelled) return;
          }

          window.clearInterval(thinkingTimer);
          statusLine.remove();

          typeOut(response.text, () => {
            termInput.disabled = false;
            termRow.removeAttribute("aria-busy");
            termRow.style.opacity = "";
            termInput.focus();
          }, true);
        } catch (error) {
          if (cancelled) return;
          window.clearInterval(thinkingTimer);
          statusLine.remove();

          console.error("Local semantic search failed:", error);

          termInput.disabled = false;
          termRow.removeAttribute("aria-busy");
          termRow.style.opacity = "";
          termInput.focus();

          const detail =
            error instanceof Error ? error.message : String(error);

          typeOut(
            "The chatbot couldn't finish that reply.\n" +
            "Technical detail: " + detail + "\n" +
            "The commands ls, cd, pwd and cat still work normally.",
            undefined,
            true
          );
        } finally {
          window.clearInterval(thinkingTimer);
          if (cancelPendingAnswer === cancelThisAnswer) cancelPendingAnswer = null;
        }

        return;
      }
    }

    /* command history */
    const hist = []; let hi = 0;
    termInput.addEventListener("keydown", e => {
      if (termInput.disabled) return;
      if (e.key === "Enter") {
        if (e.isComposing) return;
        e.preventDefault();
        if (typing && finishTyping) finishTyping();
        const v = termInput.value;
        if (v.trim()) { hist.push(v); hi = hist.length; }
        termInput.value = "";
        fitTerminalInput();
        void run(v);
      } else if (e.key === "ArrowUp") {
        if (hi > 0) { hi--; termInput.value = hist[hi] || ""; e.preventDefault(); }
      } else if (e.key === "ArrowDown") {
        if (hi < hist.length) { hi++; termInput.value = hist[hi] || ""; e.preventDefault(); }
      }
      if (e.key === "ArrowUp" || e.key === "ArrowDown") fitTerminalInput();
    });
    /* while a (Y/n) is pending, mirror typing onto the question line in real time */
    termInput.addEventListener("input", () => {
      fitTerminalInput();
      if (!pendingConfirm) return;
      const { line, base } = pendingConfirm;
      if (line) line.innerHTML = esc(base) + esc(termInput.value) + '<span class="cursor"></span>';
    });
    document.getElementById("terminal").addEventListener("click", e => {
      if (!window.getSelection().toString() && e.target.tagName !== "A") termInput.focus();
    });

    /* expose a reset so show() can clear the terminal on returning to ~/about */
    resetTerminal = () => {
      cancelPendingAnswer?.();
      cancelPendingAnswer = null;
      if (typing && finishTyping) finishTyping();
      pendingConfirm = null;
      terminal.classList.remove("confirming");
      [...termBody.children].forEach(c => { if (c !== termRow) c.remove(); });
      if (termWelcome) termBody.insertBefore(termWelcome, termRow);
      termInput.disabled = false;
      termRow.removeAttribute("aria-busy");
      termRow.style.opacity = "";
      termInput.value = "";
      fitTerminalInput();
    };

  }

  /* ---------- logo carousels (crossfade) ---------- */
  const LOGOS = {
    publications: [
      { href: "https://chem.uoi.gr/", img: "imgs/department_of_chemistry_uoi.png", alt: "Chemistry Department UOI", width: 710, height: 227 },
      { href: "https://uoi.gr/en/featured/research-committee/", img: "imgs/uoi_research.png", alt: "UOI Research", width: 212, height: 238 },
      { href: "https://olympias.lib.uoi.gr/", img: "imgs/olympias.png", alt: "Olympias Repository", width: 355, height: 114 }
    ],
    medlab: [
      { href: "https://medlab.cc.uoi.gr/", img: "imgs/medlab.png", alt: "MedLab", width: 588, height: 1005 },
      { href: "https://forth.gr/en/home/", img: "imgs/forth.png", alt: "FORTH", width: 469, height: 107 },
      { href: "https://uoi.gr/en/featured/research-committee/", img: "imgs/uoi_research.png", alt: "UOI Research", width: 212, height: 238 }
    ],
    "research-chemist": [
      { href: "https://www.elidek.gr/en/", img: "imgs/hfri.png", alt: "H.F.R.I.", width: 332, height: 111 },
      { href: "https://uoi.gr/en/featured/research-committee/", img: "imgs/uoi_research.png", alt: "UOI Research", width: 212, height: 238 }
    ],
    bachelor: [
      { href: "https://chem.uoi.gr/", img: "imgs/department_of_chemistry_uoi.png", alt: "Chemistry UOI", width: 710, height: 227 },
      { href: "https://sciences.ac.uoi.gr/", img: "imgs/positive_sciences_uoi.png", alt: "School of Sciences UOI", width: 100, height: 100 }
    ],
    "masters-chem": [
      { href: "https://chem.uoi.gr/", img: "imgs/department_of_chemistry_uoi.png", alt: "Chemistry UOI", width: 710, height: 227 },
      { href: "https://sciences.ac.uoi.gr/", img: "imgs/positive_sciences_uoi.png", alt: "School of Sciences UOI", width: 100, height: 100 }
    ],
    "masters-cs": [
      { href: "https://www.cse.uoi.gr/?lang=en", img: "imgs/cse_uoi.png", alt: "CSE UOI", width: 225, height: 225 },
      { href: "https://engineering.uoi.gr/en/", img: "imgs/engineering_uoi.png", alt: "School of Engineering UOI", width: 525, height: 225 }
    ],
    certifications: [
      { href: "https://www.coursera.org/", img: "imgs/coursera.png", alt: "Coursera", width: 859, height: 865 },
      { href: "https://www.udemy.com/", img: "imgs/udemy.png", alt: "Udemy", width: 476, height: 673 },
      { href: "https://www.deeplearning.ai/", img: "imgs/deeplearning_ai.png", alt: "DeepLearning.AI", width: 180, height: 121 },
      { href: "https://online.stanford.edu/", img: "imgs/stanford_online.png", alt: "Stanford Online", width: 900, height: 900 },
      { href: "https://www.ibm.com/us-en", img: "imgs/ibm.png", alt: "IBM", width: 340, height: 148 }
    ],
    "additional-courses": [
      { href: "https://ocw.mit.edu/", img: "imgs/mit_ocw.png", alt: "MIT OpenCourseWare", width: 566, height: 89 },
      { href: "https://openlearninglibrary.mit.edu/dashboard", img: "imgs/mit_ol.png", alt: "MIT Open Learning Library", width: 443, height: 114 },
      { href: "https://www.cs.cornell.edu/", img: "imgs/cornell.png", alt: "Cornell", width: 977, height: 220 },
      { href: "https://statquest.org/", img: "imgs/statquest.png", alt: "StatQuest", width: 225, height: 225 }
    ]
  };

  LOGOS.theses = LOGOS.publications;

  const INTERVAL = 3500;
  const DARK_INK_LOGOS = new Set([
    "imgs/medlab.png", "imgs/forth.png", "imgs/uoi_research.png",
    "imgs/department_of_chemistry_uoi.png", "imgs/olympias.png",
    "imgs/udemy.png", "imgs/mit_ocw.png", "imgs/mit_ol.png", "imgs/cornell.png"
  ]);
  document.querySelectorAll(".logos").forEach(root => {
    const items = LOGOS[root.dataset.logos] || [];
    if (!items.length) { root.remove(); return; }
    const prev = document.createElement("button");
    prev.type = "button";
    prev.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prev.setAttribute("aria-label", "Previous logo");
    const frame = document.createElement("div");
    frame.className = "frame";
    const link = document.createElement("a");
    link.target = "_blank"; link.rel = "noopener";
    const viewport = document.createElement("div");
    viewport.className = "logo-viewport";
    link.appendChild(viewport);
    frame.appendChild(link);
    items.forEach((it, idx) => {
      const img = document.createElement("img");
      img.src = it.img; img.alt = it.alt; img.loading = "eager";
      if (DARK_INK_LOGOS.has(it.img)) img.classList.add("logo-dark-ink");
      if (it.width && it.height) { img.width = it.width; img.height = it.height; }
      if (idx === 0) img.classList.add("on");
      img.setAttribute("aria-hidden", String(idx !== 0));
      viewport.appendChild(img);
    });
    const dots = document.createElement("div");
    dots.className = "logo-dots";
    items.forEach((_, idx) => {
      const dd = document.createElement("i");
      if (idx === 0) dd.classList.add("on");
      dots.appendChild(dd);
    });
    frame.appendChild(dots);
    const next = document.createElement("button");
    next.type = "button";
    next.innerHTML = '<i class="fas fa-chevron-right"></i>';
    next.setAttribute("aria-label", "Next logo");
    if (items.length > 1) root.append(prev, frame, next); else root.append(frame);

    const imgs = [...link.querySelectorAll("img")];
    const dotEls = [...dots.children];
    let i = 0, timer = null, visible = false, hovered = false;
    let slideAnimations = [];
    // Every carousel uses the same responsive frame; object-fit preserves each logo.
    link.href = items[0].href;
    const showL = idx => {
      const previous = i;
      const direction = idx >= i ? 1 : -1;
      i = (idx + items.length) % items.length;
      slideAnimations.forEach(animation => {
        animation.onfinish = null;
        animation.cancel();
      });
      slideAnimations = [];
      imgs.forEach((im, k) => {
        im.classList.remove("leaving");
        im.classList.toggle("on", k === i);
        im.setAttribute("aria-hidden", String(k !== i));
      });
      dotEls.forEach((dd, k) => dd.classList.toggle("on", k === i));
      link.href = items[i].href;
      link.setAttribute("aria-label", items[i].alt);
      if (i !== previous) {
        imgs[previous].classList.add("leaving");
        const distance = frame.clientWidth * direction;
        const timing = { duration: 650, easing: "cubic-bezier(.4,0,.2,1)" };
        // Explicit slide animations also avoid the global CSS duration reset.
        slideAnimations = [
          imgs[previous].animate([
            { transform: "translateX(0)", opacity: 1 },
            { transform: `translateX(${-distance}px)`, opacity: 0 }
          ], timing),
          imgs[i].animate([
            { transform: `translateX(${distance}px)`, opacity: 0 },
            { transform: "translateX(0)", opacity: 1 }
          ], timing)
        ];
        slideAnimations[0].onfinish = () => imgs[previous].classList.remove("leaving");
      }
    };
    const stop = () => { if (timer !== null) clearInterval(timer); timer = null; };
    const play = () => {
      stop();
      if (items.length < 2 || !visible || hovered || document.hidden) return;
      timer = setInterval(() => showL(i + 1), INTERVAL);
    };
    showL(0);
    prev.addEventListener("click", () => { showL(i - 1); play(); });
    next.addEventListener("click", () => { showL(i + 1); play(); });
    root.addEventListener("mouseenter", () => { hovered = true; stop(); });
    root.addEventListener("mouseleave", () => { hovered = false; play(); });
    document.addEventListener("visibilitychange", play);
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting && en.intersectionRatio >= 0.2;
      play();
    }, { threshold: 0.2 }).observe(root);
  });
})();
