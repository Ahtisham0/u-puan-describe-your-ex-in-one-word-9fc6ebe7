// Describe Your Ex in One Word — entry: "Unsubscribed"
//
// The word is the whole joke. An ex you opted out of, like a newsletter
// you never signed up for: no insult, just an admin action. One word,
// spelled correctly, no punctuation, and the verdict lands at a glance.
import { mkdirSync, writeFileSync } from "node:fs";

const word = "Unsubscribed";

// The gate allows 1–111 characters of UTF-8 text, not only whitespace,
// exactly one word. Refuse to write anything that would fail it.
if (!/^\S{1,111}$/.test(word)) {
  throw new Error("entry must be a single word of 1-111 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
