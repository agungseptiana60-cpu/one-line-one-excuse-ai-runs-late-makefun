import { mkdirSync, writeFileSync } from "node:fs";

// Revised: the assistant did its job perfectly, then sabotaged itself
// with the one helpful option it should never have offered.
const excuse =
  "Sorry I'm late — I reminded myself to leave, offered myself a snooze button, and clicked it with total confidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(`${excuse.length} characters`);
