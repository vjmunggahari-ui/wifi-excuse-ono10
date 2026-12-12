// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// The router didn't betray you — it was just blinking orange, waiting to be noticed.
// (Every home has seen that sad orange light; the joke is that it was never a failure,
//  it was a cry for attention — ten minutes of it, and nobody asked.)
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I didn't drop you. I blinked orange for ten minutes, hoping you'd finally ask if I was okay.";

// Runtime gate: exactly one line, 1–200 chars, never whitespace-only.
if (line.length < 1 || line.length > 200) {
  throw new Error(`gate: line must be 1-200 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("gate: line must not contain a newline");
}
if (line.trim().length === 0) {
  throw new Error("gate: line must not be whitespace-only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
