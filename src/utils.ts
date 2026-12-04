import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

export const dayName = (day: number) => `day${String(day).padStart(2, "0")}`;

export function readInput(day: number): string {
  const file = resolve(import.meta.dirname, "..", "inputs", `${dayName(day)}.txt`);
  if (!existsSync(file)) {
    throw new Error(`Missing ${file}. Run: npm run fetch -- ${day}`);
  }
  return readFileSync(file, "utf8").replace(/\n+$/, "");
}

export const lines = (input: string) => input.split("\n");
export const ints = (input: string) => (input.match(/-?\d+/g) ?? []).map(Number);
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
