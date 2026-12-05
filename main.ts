import * as fs from "node:fs";
import * as path from "node:path";

// One poem about the last message never sent: a voicemail that was never
// recorded, for someone who can no longer pick up. The message is doubly
// unsent — never spoken, and its listener gone — which is where the feeling
// lives: grief, guilt, and the small hope that even static would answer.
const POEM = [
  "I still call your number when the house goes quiet.",
  "It rings twice. I hang up before the beep.",
  "",
  "If the machine picked up, I would tell you",
  "the lilacs came back early this year,",
  "I fixed the step you always tripped on,",
  "and the last thing I said to you was hurry —",
  "hurry, I'm late — and I have carried that",
  "small, sharp sentence in my pocket ever since,",
  "like a stone smoothed by too much holding.",
  "",
  "Forgive me. The line is open. Say something back.",
  "Even static would do. Even the sound of you",
  "breathing on the other end of the quiet.",
].join("\n");

function main(): void {
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, POEM + "\n", "utf8");
}

main();
