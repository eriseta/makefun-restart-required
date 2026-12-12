// Restart Required to Update: The Honest One-Line Popup
// Writes the brutally honest one-line entry to /output/entry.txt.
import * as fs from "node:fs";

const chunkA =
  "Restart now: your export is at 98%, the invoice is unsaved, and the client joins in four minutes. ";
const chunkB = "We will reopen everything except your momentum.";
const entry = chunkA + chunkB;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
