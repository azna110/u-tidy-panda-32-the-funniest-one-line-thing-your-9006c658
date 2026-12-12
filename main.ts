// The funniest one-line thing a laptop says before dying at 1% battery.
// Deterministic: writes the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Using my last 1% to delete your search history. You're welcome.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
