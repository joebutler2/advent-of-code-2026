import { describe, expect, it } from "vitest";
import { part1, part2 } from "./solution.js";

const example = `PASTE
EXAMPLE
HERE`;

describe("DAY_NAME", () => {
  it.todo("part 1 example");
  it.todo("part 2 example");
  it("runs on the example", () => {
    expect(part1(example)).toBeDefined();
    expect(part2(example)).toBeDefined();
  });
});
