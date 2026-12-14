// The alarm clock files its own one-star review of its owner.
// It rang on the real nine-minute snooze cycle; the owner silenced
// it every time and then blamed it at work. The clock is not broken.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ owner: I rang at 7:00, 7:09 and 7:18; you slapped me " +
  "silent every time, then told your boss I never went off. " +
  "I'm not broken — I'm evidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
