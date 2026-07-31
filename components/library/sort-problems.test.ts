import { describe, it, expect } from "vitest";
import type { Problem } from "@/lib/types";
import { sortProblems } from "./sort-problems";

const p = (number: number, created: string): Problem => ({
  number, title: `#${number}`, difficulty: "Easy", tags: [], source: "", created,
  solved: false, question: "", steps: [], conceptIds: [],
});
const problems = [p(3, "2026-01-05"), p(1, "2026-03-10"), p(2, "2026-01-05"), p(4, "")];
const numbers = (list: Problem[]) => list.map((x) => x.number);

describe("sortProblems", () => {
  it("sorts by problem number", () => {
    expect(numbers(sortProblems(problems, "number"))).toEqual([1, 2, 3, 4]);
  });
  it("sorts by newest date first, tie-broken by number", () => {
    expect(numbers(sortProblems(problems, "date-desc"))).toEqual([1, 2, 3, 4]);
  });
  it("sorts by oldest date first, tie-broken by number", () => {
    expect(numbers(sortProblems(problems, "date-asc"))).toEqual([2, 3, 1, 4]);
  });
  it("keeps problems without a date at the end", () => {
    expect(numbers(sortProblems(problems, "date-desc")).at(-1)).toBe(4);
    expect(numbers(sortProblems(problems, "date-asc")).at(-1)).toBe(4);
  });
  it("does not mutate the input", () => {
    const input = [...problems];
    sortProblems(input, "date-desc");
    expect(numbers(input)).toEqual([3, 1, 2, 4]);
  });
});
