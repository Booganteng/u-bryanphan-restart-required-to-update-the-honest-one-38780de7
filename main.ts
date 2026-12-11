// Restart Required to Update: The Honest One-Line Popup
// make.fun competition u-bryanphan-restart-required-to-update-the-honest-one-38780de7
// Deterministic entry: writes exactly one honest popup line (<= 199 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt. No network, no randomness, no model call.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: the updater confesses. It waited for the worst possible
// moment (mid-sentence, unsaved document), names the concrete cost (47 tabs),
// and punctures the "quick update" lie (40 minutes vs a deadline in 30).
const LINE =
  "Restart required: I waited until you were mid-sentence in an unsaved document, closed your 47 tabs, and started a 'quick' 40-minute update. Your deadline is in 30 minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character (1-199).
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
