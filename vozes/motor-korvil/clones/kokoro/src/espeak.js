import EspeakModuleFactory from "@echogarden/espeak-ng-emscripten";

/**
 * Maps espeak-ng IPA digraphs (diphthongs/affricates, represented by eSpeak
 * as two adjacent IPA characters with no `_` phoneme separator between them)
 * to the single-character phonemes used by misaki/Kokoro.
 * Ported from the *values* of `misaki.espeak.EspeakG2P.e2m`
 * (https://github.com/hexgrad/misaki/blob/main/misaki/espeak.py); the `^`
 * tie character used there does not appear in this WASM build's IPA output,
 * so the keys here are the plain two-character IPA sequences instead.
 * @type {[string, string][]}
 */
const ESPEAK_TO_MISAKI = [
  ["tʃ", "ʧ"],
  ["dʒ", "ʤ"],
  ["ts", "ʦ"],
  ["dz", "ʣ"],
  ["aɪ", "I"],
  ["aʊ", "W"],
  ["eɪ", "A"],
  ["oʊ", "O"],
  ["əʊ", "Q"],
  ["ɔɪ", "Y"],
  ["ss", "S"],
];

/** Matches eSpeak's `(lang)` language-switch flags, e.g. `(en)`, `(fr-fr)`. */
const LANGUAGE_SWITCH_FLAG = /\([a-z-]+\)/g;

/**
 * Cleans up a single clause of raw eSpeak NG IPA output: removes
 * language-switch flags, applies the misaki phoneme remapping, and strips
 * the `_` phoneme separators inserted by `synthesize_ipa`.
 * @param {string} raw One `\n`-delimited clause from `synthesize_ipa`.
 * @returns {string} The cleaned-up phoneme string.
 */
function clean(raw) {
  let out = raw.replace(LANGUAGE_SWITCH_FLAG, "");
  for (const [from, to] of ESPEAK_TO_MISAKI) {
    out = out.replaceAll(from, to);
  }
  return out.replaceAll("_", "");
}

/** @type {Promise<any>|null} */
let workerPromise = null;

function getWorker() {
  if (!workerPromise) {
    workerPromise = EspeakModuleFactory().then((Module) => new Module.eSpeakNGWorker());
  }
  return workerPromise;
}

/**
 * Phonemize text using the multi-language eSpeak NG (Emscripten) build,
 * returning misaki-style IPA, one string per clause.
 * @param {string} text The text to phonemize.
 * @param {string} language An eSpeak NG language identifier, e.g. "es", "fr-fr", "hi", "it", "pt-br".
 * @returns {Promise<string[]>} One cleaned-up IPA string per clause.
 */
export async function espeakPhonemize(text, language) {
  const worker = await getWorker();
  const rc = worker.set_voice(null, language);
  if (rc !== 0) {
    throw new Error(`espeak-ng: failed to set voice for language "${language}" (code ${rc})`);
  }
  const { ipa } = worker.synthesize_ipa(text);
  return ipa
    .split("\n")
    .map(clean)
    .filter((clause) => clause.length > 0);
}
