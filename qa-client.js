// Lightweight UI bridge. Model code is imported only inside the worker, so a
// model/network failure cannot prevent the portfolio's navigation from starting.
let worker = null;
let preparation = null;
let nextId = 0;
let status = { state: "idle", message: "Chatbot starting soon", readiness: 0 };
const pending = new Map();
const listeners = new Set();

function setStatus(state, message, readiness = 0) {
  status = { state, message, readiness };
  for (const listener of listeners) listener(status);
}

export function subscribeBotStatus(listener) {
  listeners.add(listener);
  listener(status);
  return () => listeners.delete(listener);
}

function failWorker(error) {
  worker?.terminate();
  worker = null;
  preparation = null;
  for (const { reject, timer } of pending.values()) {
    clearTimeout(timer);
    reject(error);
  }
  pending.clear();
  setStatus("error", "Chatbot couldn't start. Ask a question to retry; commands still work.");
}

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL("./qa-worker.js", import.meta.url), { type: "module" });
  worker.addEventListener("message", ({ data }) => {
    if (data.type === "status") {
      setStatus(data.state, data.message, data.readiness);
      return;
    }
    const request = pending.get(data.id);
    if (!request) return;
    if (data.type === "progress") {
      request.onProgress?.(data.message);
      return;
    }
    clearTimeout(request.timer);
    pending.delete(data.id);
    if (data.type === "error") request.reject(new Error(data.message));
    else request.resolve(data.result);
  });
  worker.addEventListener("error", event => {
    event.preventDefault();
    failWorker(new Error(event.message || "The chatbot worker could not load."));
  });
  worker.addEventListener("messageerror", () => failWorker(new Error("The chatbot worker could not return its response.")));
  return worker;
}

function request(type, question, onProgress) {
  return new Promise((resolve, reject) => {
    const target = getWorker();
    const id = ++nextId;
    const timer = setTimeout(() => failWorker(new Error("The chatbot took too long to respond. Please try again.")), 180000);
    pending.set(id, { resolve, reject, timer, onProgress });
    try { target.postMessage({ id, type, question }); }
    catch (error) { failWorker(error); }
  });
}

export function prepareBot() {
  if (!preparation) {
    setStatus("loading", "Preparing chatbot...");
    preparation = request("prepare").catch(error => {
      preparation = null;
      setStatus("error", "Chatbot couldn't start. Ask a question to retry; commands still work.");
      throw error;
    });
  }
  return preparation;
}

export async function answer(question, onProgress = () => {}) {
  const unsubscribe = subscribeBotStatus(({ state, message }) => {
    if (state === "loading") onProgress(message);
  });
  try {
    await prepareBot();
    return await request("answer", question, onProgress);
  } finally {
    unsubscribe();
  }
}
