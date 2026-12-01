// qa-engine.js — browser-only semantic search over the portfolio Q&A.
//
// Loads the local embedding model (transformers.js, WASM), embeds every
// PORTFOLIO_DOCS.searchText once, then answers a question by cosine similarity.
// You normally don't need to touch this file — extend qa-data.js instead.
//
// Exports:
//   answer(question, onProgress) -> Promise<{text, matched}>   the grounded reply
//   getSemanticIndex(onProgress) -> Promise<{extractor, vectors}>  (optional warm-up)

import { pipeline, env } from "./vendor/transformers.min.js";
import { PORTFOLIO_DOCS } from "./qa-data.js";

// ---- transformers.js runtime config (local-only, no network model fetch) ----
env.localModelPath = new URL("./models/", import.meta.url).href;
env.allowLocalModels = true;
env.allowRemoteModels = false;
// Cache Storage is absent on plain HTTP LAN addresses; inference still works.
env.useBrowserCache = typeof globalThis.caches !== "undefined";

// Use the WASM runtime stored in ./vendor/
env.backends.onnx.wasm.wasmPaths = new URL("./vendor/", import.meta.url).href;

// GitHub Pages is not cross-origin isolated.
env.backends.onnx.wasm.numThreads = 1;

// ---- search configuration ----
// The INT8 file is about 23 MB, substantially smaller than the previous Q4 file.
const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const MODEL_DTYPE = "int8";
const CONFIDENCE_THRESHOLD = 0.28;
const INDEX_BATCH_SIZE = 4;

// Shown when a question is off-topic (nothing about Konstantinos matched well).
const OFF_TOPIC = [
  { text: "Konstantinos doesn't know the answer to that one — he only briefed me on his own life.", askKonstantinos: false },
  { text: "No way I'm asking him that. Try something about his work, studies, projects, or rowing.", askKonstantinos: false },
  { text: "He's heads-down on a model right now — can't interrupt him for that.\nAsk me about his job, education, projects, or hobbies instead.", askKonstantinos: false },
  { text: "I'd rather not bug Konstantinos with that one. I only field questions about him —\ntry his MedLab work, chemistry research, education, projects, or life.", askKonstantinos: false },
  { text: "That's outside what he told me. I'm strictly a Konstantinos-only assistant.\nType 'help' for the things I can actually answer.", askKonstantinos: false },
  { text: "Hmm, he didn't prep me for that. I can talk about his career, degrees, projects, sports, or guitar though.", askKonstantinos: false },
  { text: "Asked him — he just gave me a blank stare. Let's stick to questions about Konstantinos.", askKonstantinos: true }
];

let semanticIndexPromise = null;
let semanticProgressListener = null;
let semanticReadiness = 0;

function dotProduct(a, b) {
  let total = 0;
  for (let i = 0; i < a.length; i++) total += a[i] * b[i];
  return total;
}

function formatBytes(value) {
  if (!Number.isFinite(value) || value <= 0) return "";
  const units = ["B", "KB", "MB", "GB"];
  let size = value;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit++;
  }
  return `${size.toFixed(unit >= 2 ? 1 : 0)} ${units[unit]}`;
}

function emitSemanticProgress(message, readiness = semanticReadiness) {
  semanticReadiness = Math.max(semanticReadiness, Math.min(99, Math.round(readiness)));
  if (typeof semanticProgressListener === "function") {
    semanticProgressListener(message, semanticReadiness);
  }
}

function modelProgress(info) {
  if (!info || typeof info !== "object") return;

  if (info.status === "progress_total" || info.status === "progress") {
    const percent = Number.isFinite(info.progress)
      ? Math.max(0, Math.min(100, Math.round(info.progress)))
      : null;
    const loaded = formatBytes(info.loaded);
    const total = formatBytes(info.total);
    const amount = loaded && total ? ` · ${loaded} / ${total}` : "";
    emitSemanticProgress(
      `Loading model from this site${percent === null ? "" : `: ${percent}%`}${amount}`,
      // Small tokenizer/config files must not make the whole bot look ready.
      info.file?.endsWith(".onnx") && percent !== null ? percent * .7 : semanticReadiness
    );
    return;
  }

  if (info.status === "initiate" || info.status === "download") {
    emitSemanticProgress("Opening chatbot model files...");
  } else if (info.status === "ready") {
    emitSemanticProgress("Model loaded. Preparing portfolio answers...", 80);
  } else if (info.status === "done" && info.file?.endsWith(".onnx")) {
    emitSemanticProgress("Model downloaded. Starting chatbot...", 70);
  }
}

function allowBrowserPaint() {
  return new Promise(resolve => setTimeout(resolve, 0));
}

async function createSemanticIndex() {
  semanticReadiness = 0;
  emitSemanticProgress("Starting the browser-only semantic model...");

  const extractor = await pipeline("feature-extraction", MODEL_ID, {
    dtype: MODEL_DTYPE,
    device: "wasm",
    progress_callback: modelProgress
  });

  const vectors = [];
  const totalDocs = PORTFOLIO_DOCS.length;

  // Smaller batches keep the page responsive and let the status text repaint.
  for (let start = 0; start < totalDocs; start += INDEX_BATCH_SIZE) {
    const end = Math.min(start + INDEX_BATCH_SIZE, totalDocs);
    emitSemanticProgress(`Preparing portfolio answers: ${start}/${totalDocs} sections...`, 80 + 19 * start / totalDocs);
    await allowBrowserPaint();

    const batchEmbeddings = await extractor(
      PORTFOLIO_DOCS.slice(start, end).map(doc => doc.searchText),
      { pooling: "mean", normalize: true }
    );
    vectors.push(...batchEmbeddings.tolist());
  }

  emitSemanticProgress(`Preparing portfolio answers: ${totalDocs}/${totalDocs} sections...`, 99);
  await allowBrowserPaint();

  return { extractor, vectors };
}

export function getSemanticIndex(onProgress) {
  semanticProgressListener = onProgress;

  if (!semanticIndexPromise) {
    semanticIndexPromise = createSemanticIndex().catch(error => {
      // Permit another attempt if a temporary download or browser error occurs.
      semanticIndexPromise = null;
      throw error;
    });
  }

  return semanticIndexPromise;
}

// Each pool gets a shuffled bag of reply indices. Every reply is used once
// before the bag is shuffled again, and a fresh page load gets a fresh order.
const replyIndices = new WeakMap();

function shuffledIndices(length) {
  const indices = Array.from({ length }, (_, index) => index);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function nextReply(pool) {
  let indices = replyIndices.get(pool);
  if (!indices || indices.length === 0) {
    indices = shuffledIndices(pool.length);
  }
  const index = indices.pop();
  replyIndices.set(pool, indices);
  return pool[index];
}

function pickReply(doc) {
  const reply = doc.answer;
  const text = Array.isArray(reply)
    ? nextReply(reply)
    : reply;
  return { text, matched: true, askKonstantinos: doc.askKonstantinos !== false };
}

function normalizePhrase(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
}

export async function answer(question, onProgress = () => {}) {
  const normalizedQuestion = question.trim().slice(0, 300);
  if (!normalizedQuestion) return { text: "Ask me something about Konstantinos.", matched: false, askKonstantinos: false };

  try {
    const { extractor, vectors } = await getSemanticIndex(onProgress);
    // Short conversational phrases are easily confused by semantic similarity.
    // Use the authored examples, sharing the topic's reply cycle.
    const phrase = normalizePhrase(normalizedQuestion);
    const directReply = phrase && PORTFOLIO_DOCS.find(doc => doc.askKonstantinos === false &&
      doc.searchText.split(/[.!?\n]+/).some(example => normalizePhrase(example) === phrase));
    if (directReply) return pickReply(directReply);

    onProgress("Understanding your question...");
    await allowBrowserPaint();

    const questionEmbedding = await extractor(normalizedQuestion, {
      pooling: "mean",
      normalize: true
    });
    const questionVector = questionEmbedding.tolist()[0];

    let bestIndex = -1;
    let bestScore = -Infinity;

    for (let i = 0; i < vectors.length; i++) {
      // Both vectors are normalized, so dot product equals cosine similarity.
      const score = dotProduct(questionVector, vectors[i]);
      if (score > bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }

    if (bestIndex === -1 || bestScore < CONFIDENCE_THRESHOLD) {
      return { ...nextReply(OFF_TOPIC), matched: false };
    }

    return pickReply(PORTFOLIO_DOCS[bestIndex]);
  } finally {
    // progress callbacks are per-call; don't keep a stale terminal listener around.
    semanticProgressListener = null;
  }
}
