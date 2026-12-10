import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const letter = [
  "Dear future me,",
  "Remember the blue envelope on the kitchen table, marked WEDDING in your mother's handwriting. You took half of it for a coin a stranger swore would double by Friday. By Friday, half was gone. You ate instant noodles beside your buzzing phone, refreshing a red chart instead of calling her. It cost more than money: you lied at dinner. Keep one rule taped inside that envelope: if you cannot say the risk out loud to her, do not buy. Now put the phone face-down. Eat first.",
].join("\n");

function checkGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 500) {
    throw new Error(`entry must be 1-500 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with white space");
  }
}

checkGate(letter);

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, letter, "utf8");

const readBack = readFileSync(target, "utf8");
if (readBack !== letter) {
  throw new Error("read-back does not match the letter that was written");
}
checkGate(readBack);
console.log(`wrote ${[...readBack].length} characters to ${target}`);
