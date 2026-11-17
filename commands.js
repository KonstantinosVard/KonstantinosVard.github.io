// commands.js — the terminal's built-in commands (the part you extend).
//
// Each command is one entry in COMMANDS:
//
//   name: {
//     desc: "shown in `help`",        // optional; omit to hide from help
//     aliases: ["hi", "hey"],          // optional extra names that run this command
//     run(ctx) { ... return ... }      // what the command does
//   }
//
// A run(ctx) returns ONE of:
//   • a string                      → printed in the terminal
//   • { text, then }                → print `text`, then perform an action:
//                                       then = { type: "nav",   id }   navigate to a panel
//                                       then = { type: "clear" }       clear the screen
//   • null / undefined              → "not handled" → falls through to the AI model
//
// ctx gives you (all pure data/helpers — no DOM):
//   ctx.arg        normalized argument string (path-cleaned, e.g. "experience/medlab")
//   ctx.args       raw words after the command, e.g. ["hello", "world"]
//   ctx.rawInput   the full original line
//   ctx.dirs       () => top-level section names  e.g. ["experience","education",...]
//   ctx.listDir    (name) => item ids in a section, or null if no such section
//   ctx.resolve    (path) => { id, display } for a known path, or null
//   ctx.files      map of "section/id" -> short text (built from the page panels)
//   ctx.contact    { email, linkedin, github }
//
// To add a command: copy a block below, change the name + run(). Nothing else
// in the site needs to change, and `help` will list it automatically.

export const CONTACT = {
  email: "kostasvard98@gmail.com",
  linkedin: "linkedin.com/in/konstantinos-vardakas-a4536b295",
  github: "github.com/KonstantinosVard"
};

export const COMMANDS = {
  help: {
    // `help` is generated from this registry — see buildHelp() below.
    desc: "show this help",
    run: () => buildHelp()
  },

  ls: {
    desc: "list sections / files — ls [dir]",
    run: ({ arg, dirs, listDir }) => {
      if (!arg) return dirs().map(x => x + "/").join("  ");
      const items = listDir(arg.split("/")[0]);
      return items
        ? items.map(id => id + ".txt").join("  ")
        : "ls: cannot access '" + arg + "': No such directory";
    }
  },

  cd: {
    desc: "jump to a section, e.g. cd experience/medlab",
    run: ({ arg, resolve }) => {
      if (!arg || arg === "~") return "already home :)";
      const path = arg.toLowerCase().replace(/\.txt$/, "");
      const hit = resolve(path);
      if (!hit) return "cd: no such file or directory: " + arg;
      // the terminal will ask "Move to ...? (Y/n)" before navigating.
      return { then: { type: "nav", id: hit.id } };
    }
  },

  cat: {
    desc: "read a file — e.g. cat contact.txt or cat education/masters-cs.txt",
    run: ({ arg, files, contact }) => {
      if (!arg) return "cat: missing file. Try 'cat contact.txt' or 'ls' to see sections.";

      // contact.txt stays special (formatted links)
      if (/^(~?\/)?contact(\.txt)?$/i.test(arg) || /contact\.txt$/i.test(arg)) {
        return "email: " + contact.email +
               "\nlinkedin: " + contact.linkedin +
               "\ngithub: " + contact.github;
      }

      // normalize: strip a leading ~/ and a trailing .txt → "section/id"
      const key = arg.replace(/^~\/?/, "").replace(/\.txt$/i, "").replace(/\/+$/, "");

      // exact "section/id"
      if (files[key]) return files[key];

      // bare id without its section? find the first match.
      const match = Object.keys(files).find(k => k.split("/")[1] === key);
      if (match) return files[match];

      return "cat: " + arg + ": No such file. Try 'ls <section>' to list its files.";
    }
  },

  pwd: {
    desc: "print working directory",
    run: () => "/home/visitor/about-kostas"
  },

  whoami: {
    desc: "who is at this terminal",
    run: () =>
      "visitor — using a browser-only semantic search assistant about Kostas." +
      "\nNo backend, API key, or server-side inference is used."
  },

  clear: {
    desc: "clear the screen",
    run: () => ({ then: { type: "clear" } })
  },

  sudo: {
    // hidden from help on purpose (easter egg)
    run: ({ arg }) => {
      const hire = /hire/.test(arg);
      return {
        text: hire
          ? "[sudo] permission granted."
          : "visitor is not in the sudoers file. This incident will be reported (to Kostas).",
        then: hire ? { type: "nav", id: "contact" } : null
      };
    }
  },

  exit: {
    aliases: ["logout"],
    run: () => "there's no escape — but you can browse the rest of the site ;)"
  },

  echo: {
    desc: "echo back text",
    run: ({ args }) => args.join(" ")
  },

  hello: {
    aliases: ["hi", "hey"],
    run: () => "hey! ask me anything about Kostas — try 'what does he do at MedLab?'"
  },

  thanks: {
    aliases: ["thank"],
    run: () => "anytime. he's the one who did all the work though."
  },

  /* ---------- a few more, in the same spirit ---------- */

  date: {
    desc: "show the current date & time",
    run: () => new Date().toString()
  },

  history: {
    desc: "a very short version of Kostas' story",
    run: () =>
      "Chemistry (BSc, 2022) → Synthetic Chemistry, Biochemistry & Bioactive Compounds (MSc, 2024)\n" +
      "→ Data Science & Engineering (MSc, 2026). Now a Machine Learning Engineer at MedLab."
  },

  skills: {
    desc: "the short stack",
    run: () =>
      "languages : Python, TypeScript/JavaScript, C, C++, SQL\n" +
      "ml/tools  : DVC, MLflow, PostgreSQL, MinIO, Keycloak, FastAPI, Docker\n" +
      "science   : NMR, DFT, synthesis, kinetics\n" +
      "for the long version, just ask — e.g. 'what tools does he use?'"
  },

  resume: {
    aliases: ["cv"],
    desc: "where to find the full CV",
    run: () => ({
      text: "the whole site is the résumé — best seen under ~/experience.",
      then: { type: "nav", id: "medlab" }
    })
  },

  contact: {
    desc: "how to reach Kostas",
    run: ({ contact }) => ({
      text: "email   : " + contact.email +
            "\nlinkedin: " + contact.linkedin +
            "\ngithub  : " + contact.github,
      then: { type: "nav", id: "contact" }
    })
  },

  // ----- jokes / easter eggs (no desc → hidden from help) -----

  man: {
    run: ({ arg }) =>
      arg
        ? "No manual entry for " + arg + ". This terminal only documents one human: Kostas.\nTry 'help', or 'whoami'."
        : "What manual page do you want? (there's really only one: 'man kostas')"
  },

  rm: {
    run: ({ arg }) =>
      /-rf/.test(arg) || /\*/.test(arg)
        ? "nice try. this filesystem is read-only — Kostas' achievements don't delete that easily."
        : "rm: cannot remove '" + (arg || "") + "': Permission denied (and rude)."
  },

  vim: {
    aliases: ["vi", "nano", "emacs"],
    run: () => "you're stuck in the portfolio, not an editor. type 'help' — that's the only way out ;)"
  },

  ping: {
    run: ({ arg }) =>
      "PING " + (arg || "kostas") + ": reply in <50ms — he's responsive. for real contact, type 'contact'."
  },

  coffee: {
    aliases: ["tea"],
    run: () => "brewing... ☕  fun fact: most of this portfolio was built on exactly this."
  },

  joke: {
    desc: "a programmer joke, on the house",
    run: () => {
      const jokes = [
        "a chemist and a data scientist walk into a bar. same person. it's Kostas.",
        "why did the model cross the validation set? to avoid overfitting on the other side.",
        "there are 10 kinds of people: those who read this in binary, and Kostas.",
        "I'd tell you a UDP joke, but you might not get it.",
        "his code has no bugs — only undocumented features (he documented them anyway)."
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    }
  },

  whoareyou: {
    run: () => "a tiny browser-only bot that lives on this page and only knows one topic: Kostas.\n(see 'whoami' for the full disclaimer.)"
  }
};

// Conversational one-liners handled WITHOUT the model. Each entry is a
// [regex, reply]. Matched against the lowercased, punctuation-trimmed input.
// Add small talk here; anything not matched falls through to the model.
export const SMALL_TALK = [
  [/^(what(?:'s| is) up|sup|how are you|how(?:'s| is) it going)$/,
   "all good here — browsing ~/about and ready to answer questions about Kostas."]
];

// ---- help text, generated from the registry above ----
function buildHelp() {
  const lines = Object.entries(COMMANDS)
    .filter(([, c]) => c.desc)              // only documented commands
    .map(([name, c]) => "  " + name.padEnd(8) + "  " + c.desc);
  return "ask anything about Kostas in plain words, or use:\n" + lines.join("\n");
}

// Build a name → command lookup that also includes aliases.
// (Computed once and reused by the terminal.)
export function buildCommandIndex() {
  const index = {};
  for (const [name, cmd] of Object.entries(COMMANDS)) {
    index[name] = cmd;
    for (const a of cmd.aliases || []) index[a] = cmd;
  }
  return index;
}
