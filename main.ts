import { mkdirSync, writeFileSync } from "node:fs";

// Final line: the plant reviews its caretaker like a disappointed
// customer. The grievance is specific — the tag promised "impossible to
// kill", then a holiday exposed the truth — and the joke lands on the last
// beat, because the window, at least, is lovely. 31 words, 173 chars,
// limit 199.
// Intent: the plant's one-star logic — it bought the "impossible to kill"
// promise, so the complaint is the caretaker's fault, not the plant's.
const ENTRY =
  "Two stars. He bought me because the tag said 'impossible to kill.' Four months and one holiday later, I am living proof the tag was optimistic. The window is lovely, though.";

const CHAR_LIMIT = 199;
const entryLen = [...ENTRY].length;
if (
  ENTRY.trim().length === 0 ||
  entryLen > CHAR_LIMIT ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\t") ||
  ENTRY !== ENTRY.trim()
) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
