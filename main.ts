// A 3pm text from an empty mug, phrased as a quiet negotiation:
// one refill deadline, traded against one witnessed secret.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const textFromMug =
  "Your chipped blue mug, empty at 3pm. Refill by 3:15 or your coworkers learn you practice 'per my last email' on me in a villain voice before you hit send.";

const destinations = [join(process.cwd(), "output")];
if (existsSync("/output")) destinations.push("/output");

for (const dir of destinations) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), `${textFromMug}\n`, "utf8");
  } catch {
    // Best effort only: a read-only output folder must not stop the run.
  }
}

console.log(textFromMug);
console.log(`chars=${[...textFromMug].length}`);
