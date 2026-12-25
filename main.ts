import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const entry: string =
  "Whisk 200g Greek yogurt (20g protein) and 30g chocolate whey (24g); fold in 100g cottage cheese (11g), 80g frozen cherries, 15g chia. Cold cheesecake bowl: 57g protein, 4 minutes.";

const problems: string[] = [];
if (entry.length === 0 || entry.length > 180) problems.push("length");
if (/[\r\n]/.test(entry)) problems.push("not one line");
if (entry.includes("#")) problems.push("hashtag");
if (/https?:\/\//i.test(entry)) problems.push("url");
if (problems.length > 0) {
  throw new Error(`Entry rejected: ${problems.join(", ")} (${entry.length} chars)`);
}

const destination: string = resolve(process.argv[2] ?? "/output/entry.txt");
await mkdir(dirname(destination), { recursive: true });
await writeFile(destination, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${destination}`);
