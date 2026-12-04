import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { dayName } from "../src/utils.js";

const YEAR = 2026;
const root = resolve(import.meta.dirname, "..");

function session(): string {
  if (process.env.AOC_SESSION) return process.env.AOC_SESSION;
  const envFile = resolve(root, ".env");
  if (existsSync(envFile)) {
    const m = readFileSync(envFile, "utf8").match(/^AOC_SESSION=(.+)$/m);
    if (m?.[1]) return m[1].trim();
  }
  throw new Error("Set AOC_SESSION (see .env.example)");
}

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run fetch -- <day 1-25>");
  process.exit(1);
}
const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
  headers: { cookie: `session=${session()}`, "user-agent": "advent-of-code-2026 personal input fetcher" },
});
if (!res.ok) {
  console.error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  process.exit(1);
}
mkdirSync(resolve(root, "inputs"), { recursive: true });
writeFileSync(resolve(root, "inputs", `${dayName(day)}.txt`), await res.text());
console.log(`Saved inputs/${dayName(day)}.txt`);
