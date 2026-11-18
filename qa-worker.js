import { answer, getSemanticIndex } from "./qa-engine.js?worker=1";

const report = (state, message) => self.postMessage({ type: "status", state, message });

// Serialize inference requests; preparation and questions share the same index.
let queue = Promise.resolve();
self.addEventListener("message", ({ data }) => {
  queue = queue.then(async () => {
    const { id, type, question } = data;
    try {
      if (type === "prepare") {
        report("loading", "Preparing chatbot...");
        await getSemanticIndex(message => report("loading", message));
        report("ready", "Chatbot ready");
        self.postMessage({ type: "result", id });
      } else if (type === "answer") {
        const result = await answer(question, message => {
          self.postMessage({ type: "progress", id, message });
        });
        self.postMessage({ type: "result", id, result });
      }
    } catch (error) {
      if (type === "prepare") report("error", "Chatbot couldn't start. Ask a question to retry; commands still work.");
      self.postMessage({ type: "error", id, message: error instanceof Error ? error.message : String(error) });
    }
  });
});
