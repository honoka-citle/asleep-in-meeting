import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest one-line excuse for falling asleep in a meeting.
// Deny, rebrand as power-saving mode, and claim the dreams were
// taking notes while the face pretended to agree. Technical-sounding denial.
// Within the 160-character limit.
const line =
  "I wasn't asleep — I was in power-saving mode, buffering the meeting so my dreams could take notes and my face could pretend to agree.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line + "\n");
