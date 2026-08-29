"use client";
import { isValidElement, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { highlightClient } from "@/lib/highlight-client";
import { useTheme } from "@/components/theme/ThemeProvider";

function CodeBlock({ code, lang, fallback }: { code: string; lang: string; fallback: React.ReactNode }) {
  const { theme } = useTheme();
  const [html, setHtml] = useState<{ light: string; dark: string } | null>(null);
  useEffect(() => {
    let alive = true;
    highlightClient(code, lang).then((result) => { if (alive && result) setHtml(result); });
    return () => { alive = false; };
  }, [code, lang]);
  if (!html) return <>{fallback}</>;
  return <div dangerouslySetInnerHTML={{ __html: theme === "dark" ? html.dark : html.light }} />;
}

function extractCodeBlock(children: React.ReactNode): { code: string; lang: string } | null {
  const child = Array.isArray(children) ? children[0] : children;
  if (!isValidElement(child)) return null;
  const { className, children: raw } = child.props as { className?: string; children?: React.ReactNode };
  const match = /language-(\S+)/.exec(className ?? "");
  if (!match || typeof raw !== "string") return null;
  return { code: raw.replace(/\n$/, ""), lang: match[1].toLowerCase() };
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-notes">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          pre({ node: _node, children, ...props }) {
            const block = extractCodeBlock(children);
            if (block) {
              return (
                <CodeBlock code={block.code} lang={block.lang}
                  fallback={<pre {...props}>{children}</pre>} />
              );
            }
            return <pre {...props}>{children}</pre>;
          },
          a({ node: _node, children, ...props }) {
            return <a target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
          },
          code({ node: _node, className, children, ...props }) {
            const isBlock = /language-/.test(className ?? "");
            if (isBlock) return <code className={className} {...props}>{children}</code>;
            return (
              <code className="rounded bg-panel-2 px-1.5 py-0.5 font-mono text-[.85em] text-fg-2" {...props}>
                {children}
              </code>
            );
          },
          table({ node: _node, children, ...props }) {
            return (
              <div className="my-3 max-w-full overflow-x-auto rounded-block border border-line">
                <table className="w-full border-collapse text-left" {...props}>
                  {children}
                </table>
              </div>
            );
          },
          thead({ node: _node, children, ...props }) {
            return <thead className="bg-panel-2" {...props}>{children}</thead>;
          },
          th({ node: _node, children, ...props }) {
            return (
              <th className="px-4 py-2 font-mono text-[12px] font-medium text-fg-3" {...props}>
                {children}
              </th>
            );
          },
          td({ node: _node, children, ...props }) {
            return (
              <td className="border-t border-line px-4 py-2.5 text-[14px] text-fg-2" {...props}>
                {children}
              </td>
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
