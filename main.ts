// One-Line Office Joke Laugh-Off: one original office joke, one line, <=200 chars.
// The program writes the judged text to /output/entry.txt.
//
// The joke's move: not "this meeting could have been an email" and not a
// printer gag — the 2026 office's AI notetaker writes a summary longer than
// the meeting itself, so the meeting breeds a second meeting to discuss it.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "Our meeting's AI notetaker sent a summary longer than the meeting, so now we need a meeting to discuss the summary.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
