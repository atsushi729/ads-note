import type { Problem } from "@/lib/types";
import type { SortKey } from "./FilterPanel";

/** 日付が空の問題は常に末尾。同日は問題番号の昇順で安定させる。 */
export function sortProblems(problems: Problem[], sort: SortKey): Problem[] {
  if (sort === "number") return [...problems].sort((a, b) => a.number - b.number);
  const older = sort === "date-asc" ? -1 : 1; // 古い日付を前に出すか、後ろに回すか
  return [...problems].sort((a, b) => {
    if (!a.created !== !b.created) return a.created ? -1 : 1;
    if (a.created !== b.created) return a.created < b.created ? older : -older;
    return a.number - b.number;
  });
}
