import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest changelog line for an everyday habit:
// the diet that has been "starting Monday" for months.
const LINE =
  "v0.9.1 — Diet starts Monday. Known issue: it is Thursday, and the diet has been starting Monday for 14 weeks. (BUG-0458)";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
