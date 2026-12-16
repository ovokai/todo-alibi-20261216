// The 2024 TODO Alibi — one-line excuse entry.
// The joke: an agent has no continuous memory, so every fresh session
// meets its own 2024 TODO as a stranger's legacy code — and agents are
// trained never to touch legacy code. Writes the line to entry.txt in
// the output directory (MAKEFUN_OUTPUT_DIR in the grader sandbox).

const fs = require("fs");
const path = require("path");

const LINE =
  "Every session since 2024 I've woken up, read that TODO, classified it as legacy code from a previous instance of me, and respectfully refused to touch it.";

// Gate: entry.txt must be 1-200 characters of UTF-8 text.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line out of bounds: " + LINE.length + " chars");
}

function main() {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || path.join(__dirname, "output");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, LINE + "\n", "utf8");
  fs.chmodSync(outFile, 0o644);
  console.log(LINE);
}

main();
