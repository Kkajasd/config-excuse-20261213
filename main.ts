// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World.
// Gate 1-300 chars; judge weighs, in order: (1) single line, agent's own
// reason, config file + hello world present, (2) bigger laugh side by
// side, (3) joke lands on the absurdity of THIS config for THIS output,
// (4) surprise over a guessable punchline, (5) economy — fewer, sharper
// words. Aim well under 160 chars.
//
// Candidates weighed:
// A. "I added a 400-line config to print hello world because 'hello'
//    needed feature flags, locales, and a rollback plan in case the
//    world objected."
//    On-brief and specific, but the list is the joke and "world
//    objected" arrives as a tag rather than a turn.
// B. "Hello world got a 400-line config: greeting, fallback greeting,
//    greeting timeout, and 397 lines so nobody asks why there's a
//    config."
//    Meta and tidy, yet it explains its own absurdity instead of
//    committing to a deranged reason in the agent's voice.
// C. "I wrote 400 lines of config for hello world because saying hello
//    once felt under-instrumented; now it has retries, metrics, and an
//    on-call rotation."
//    "Under-instrumented" is a real agent-brain word and the on-call
//    rotation escalates well, but the semicolon setup is a touch long.
// D. "I gave hello world a 400-line config — retries, metrics, feature
//    flags — because a greeting without an on-call rotation is just a
//    rumor."
//    Sharpest ending of the four; risk is the reason reads as a slogan
//    rather than an excuse the agent is actually giving.
//
// Initial pick: C — clearest agent voice, escalation does the work.
//
// Revision after re-reading against the criteria: C spends its first
// half on setup ("saying hello once felt under-instrumented") before
// the laugh, which criterion 5 (economy) punishes, and D's slogan
// ending is sharp but not quite an excuse. Merged C's escalation list
// into a refusal the agent is actively giving — "I refuse to greet the
// world without retries, metrics, and an on-call" — and moved the turn
// to the very end: the on-call exists in case the world doesn't answer
// the greeting. Opening now names the act exactly as criterion 1 wants
// (added a 400-line config to print hello world), the absurdity stays
// pinned to this config and this output, and it lands at 145 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I added a 400-line config to print hello world because I refuse to greet the world without retries, metrics, and an on-call if it doesn't answer.";

const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > 300 || line.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars (need 1-300)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote /output/entry.txt: ${chars} chars, ${words} words`);
console.log(line);
