import { dayName, readInput } from "../src/utils.js";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: npm run solve -- <day 1-25>");
  process.exit(1);
}
const mod = await import(`../src/${dayName(day)}/solution.js`);
const input = readInput(day);
for (const [name, fn] of [["part 1", mod.part1], ["part 2", mod.part2]] as const) {
  const t = performance.now();
  const answer = fn(input);
  console.log(`${name}: ${answer}  (${(performance.now() - t).toFixed(1)}ms)`);
}
