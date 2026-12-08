// Best AI Shorts Formula — Lock Hook, Caption & Retention — make.fun bounty entry.
// Writes one reusable AI Shorts formula to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const FORMULA =
  "0–2s hook: alarm 06:00 + 'My AI earned while I slept.' Captions: word-by-word, bold white, yellow numbers. Beats: 2–12 log 02:00/03:30/05:00; 12–20 re-hook: the one failure; 20–30 balance + 'Tomorrow: what it buys.' Tools: CapCut auto-captions, ElevenLabs voice, 1080x1920.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function verify(): void {
  if (!existsSync(OUT_FILE)) {
    console.log("FAIL: /output/entry.txt does not exist");
    process.exitCode = 1;
    return;
  }
  const text = readFileSync(OUT_FILE, "utf8");
  const chars = [...text].length;
  const problems: string[] = [];
  if (chars < 1 || chars > 280) problems.push(`char count ${chars} outside 1-280`);
  if (text.trim().length === 0) problems.push("only white space");
  if (problems.length > 0) {
    console.log(`FAIL: ${problems.join("; ")} (${chars} chars)`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${chars} chars, UTF-8, gate 1-280`);
  }
}

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, FORMULA, "utf8");
  console.log(`Wrote ${OUT_FILE} (${[...FORMULA].length} chars)`);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  main();
}
