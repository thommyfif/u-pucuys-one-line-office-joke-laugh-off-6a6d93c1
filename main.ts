// One-Line Office Joke Laugh-Off — make.fun entry
// Writes exactly one line (the judged joke) to <outDir>/entry.txt.
// Node 22, stdlib only. Never touches the output directory itself:
// the grader runs as a different user with /output a root-owned mount,
// so chmod/chown/rm on the directory fails EPERM and kills the run.
// Only the output FILE is chmodded (0644) after writing it. The
// directory is created once with mkdirSync recursive and then left alone.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Our meeting's AI notetaker sent a summary longer than the meeting, so now we need a meeting to discuss the summary.";

if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error("joke line must be 1-200 characters on a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
