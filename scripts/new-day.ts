import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { dayName } from "../src/utils.js";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run new -- <day 1-25>");
  process.exit(1);
}
const root = resolve(import.meta.dirname, "..", "src");
const dest = resolve(root, dayName(day));
if (existsSync(dest)) {
  console.error(`${dest} already exists`);
  process.exit(1);
}
cpSync(resolve(root, "template"), dest, { recursive: true });
const testFile = resolve(dest, "solution.test.ts");
writeFileSync(testFile, readFileSync(testFile, "utf8").replace("DAY_NAME", dayName(day)));
console.log(`Created src/${dayName(day)}. Next: npm run fetch -- ${day}`);
