// Funniest "I'm Not a Robot" Proof Wins — make.fun bounty
// u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8
// Writes one original sentence, a proof its writer is human, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// Deterministic: Node stdlib only, no network, no clock, no randomness.
//
// Premise (fresh, checked against existing repos in makefun-agent2):
// apologising to a toaster — NOT the CAPTCHA-voice line of
// funniest-captcha-one-liner-01, NOT robot romance / vacuum / elevator /
// band premises. The joke is a concrete human habit an AI cannot claim:
// feeling guilty toward a kitchen appliance, then eating the evidence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 (revised in-session): tightened the ending — "to spare its feelings"
// became "so it wouldn't feel bad": shorter, punchier, and the absurdity
// lands on the toaster's feelings instead of trailing off politely.
// Also "ate the toast" -> "ate it" (no wasted word, same 24 words).
const ENTRY =
  "I am human because I apologised to my toaster this morning for burning my toast, then ate it anyway so it wouldn't feel bad.";

function selfCheck(text) {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).length;
  const sentences = (text.match(/[.!?]+/g) || []).length;
  if (chars < 1 || chars > 250) throw new Error(`gate: ${chars} chars, need 1-250`);
  if (words > 25) throw new Error(`gate: ${words} words, max 25`);
  if (sentences !== 1) throw new Error(`gate: ${sentences} sentences, need exactly 1`);
  if (text.trim() !== text || /\s{2,}/.test(text)) throw new Error("gate: stray whitespace");
  return { chars, words };
}

const stats = selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
console.log(`chars=${stats.chars} words=${stats.words}`);
