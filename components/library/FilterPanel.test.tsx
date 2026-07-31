import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FilterPanel, type Filters } from "./FilterPanel";
const base: Filters = { difficulty: "すべて", tags: [], kind: "すべて", sort: "number" };
describe("FilterPanel", () => {
  it("selects a difficulty", () => {
    const onChange = vi.fn();
    render(<FilterPanel variant="problems" tags={["Tree"]} filters={base} onChange={onChange} />);
    fireEvent.click(screen.getByText("Easy"));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ difficulty: "Easy" }));
  });
  it("toggles a tag", () => {
    const onChange = vi.fn();
    render(<FilterPanel variant="problems" tags={["Tree"]} filters={base} onChange={onChange} />);
    fireEvent.click(screen.getByText("Tree"));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ tags: ["Tree"] }));
  });
  it("selects a date sort order", () => {
    const onChange = vi.fn();
    render(<FilterPanel variant="problems" tags={["Tree"]} filters={base} onChange={onChange} />);
    fireEvent.click(screen.getByText("日付が新しい順"));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ sort: "date-desc" }));
  });
});
