import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { Markdown } from "./Markdown";
describe("Markdown", () => {
  it("renders paragraphs and inline code", async () => {
    render(<Markdown>{"hello `root` world"}</Markdown>);
    expect(await screen.findByText("root")).toBeInTheDocument();
  });
  it("renders list items", async () => {
    render(<Markdown>{"- one\n- two"}</Markdown>);
    expect(await screen.findByText("one")).toBeInTheDocument();
  });
  it("highlights fenced code blocks with shiki", async () => {
    const { container } = render(<Markdown>{"```python\nprint('hi')\n```"}</Markdown>);
    await waitFor(() => {
      const pre = container.querySelector("pre.shiki");
      expect(pre).toBeTruthy();
      expect(pre!.querySelectorAll("span[style]").length).toBeGreaterThan(0);
    }, { timeout: 10000 });
  }, 15000);
  it("keeps a plain code block for unknown languages", async () => {
    const { container } = render(<Markdown>{"```unknownlang\nfoo\n```"}</Markdown>);
    expect(await screen.findByText("foo")).toBeInTheDocument();
    expect(container.querySelector("pre code")).toBeTruthy();
  });
  it("opens links in a new tab", async () => {
    render(<Markdown>{"[deque](https://docs.python.org/3/library/collections.html)"}</Markdown>);
    const link = await screen.findByRole("link", { name: "deque" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
  it("renders GFM tables with design-system classes", async () => {
    render(<Markdown>{"| a | b |\n| --- | --- |\n| 1 | 2 |"}</Markdown>);
    const table = await screen.findByRole("table");
    expect(table).toHaveClass("border-collapse");
    expect(table.parentElement).toHaveClass("rounded-block", "border", "border-line");
    expect(screen.getByText("a").closest("th")).toHaveClass("text-fg-3");
    expect(screen.getByText("1").closest("td")).toHaveClass("border-t", "border-line");
  });
});
