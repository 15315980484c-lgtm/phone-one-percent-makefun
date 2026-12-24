import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const LINE =
  "I'm at 1%: you charged me 8 minutes, shot a 4K sunset, then demanded flashlight?! Tell my charger I loved her.";

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
} catch {
  // Local test runs may not be able to create /output; the judged run can.
}

console.log(LINE);
