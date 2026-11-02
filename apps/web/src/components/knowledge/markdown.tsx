import React from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";

/**
 * Minimal, dependency-free renderer for the Knowledge Hub markdown subset:
 * ## / ### headings, paragraphs, "- " and "1. " lists, "> " callouts, **bold**, *italic*, `code`, [text](url).
 * Output is built from React elements only (no innerHTML), and link targets are restricted to safe schemes.
 */

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/|#)/i;

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${i++}`;

    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const [, label, href] = /\[([^\]]+)\]\(([^)\s]+)\)/.exec(token)!;
      if (!SAFE_HREF.test(href)) {
        nodes.push(label);
      } else if (href.startsWith("/") || href.startsWith("#")) {
        nodes.push(
          <Link key={key} href={href} className="link">
            {label}
          </Link>,
        );
      } else {
        nodes.push(
          <a key={key} href={href} className="link" target="_blank" rel="noopener noreferrer">
            {label}
          </a>,
        );
      }
    } else {
      nodes.push(<em key={key}>{token.slice(1, -1)}</em>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

type Block =
  | { type: "h2" | "h3" | "p" | "quote"; text: string }
  | { type: "ul" | "ol"; items: string[] };

function parse(source: string): Block[] {
  const blocks: Block[] = [];
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  let para: string[] = [];

  const flush = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].trimEnd();
    if (!line.trim()) {
      flush();
      continue;
    }
    let m: RegExpExecArray | null;
    if ((m = /^###\s+(.*)$/.exec(line))) {
      flush();
      blocks.push({ type: "h3", text: m[1] });
    } else if ((m = /^##?\s+(.*)$/.exec(line))) {
      flush();
      blocks.push({ type: "h2", text: m[1] });
    } else if (/^>\s?/.test(line)) {
      flush();
      const quote: string[] = [line.replace(/^>\s?/, "")];
      while (idx + 1 < lines.length && /^>\s?/.test(lines[idx + 1])) quote.push(lines[++idx].replace(/^>\s?/, ""));
      blocks.push({ type: "quote", text: quote.join(" ") });
    } else if (/^[-*]\s+/.test(line)) {
      flush();
      const items = [line.replace(/^[-*]\s+/, "")];
      while (idx + 1 < lines.length && /^[-*]\s+/.test(lines[idx + 1])) items.push(lines[++idx].replace(/^[-*]\s+/, ""));
      blocks.push({ type: "ul", items });
    } else if (/^\d+[.)]\s+/.test(line)) {
      flush();
      const items = [line.replace(/^\d+[.)]\s+/, "")];
      while (idx + 1 < lines.length && /^\d+[.)]\s+/.test(lines[idx + 1])) items.push(lines[++idx].replace(/^\d+[.)]\s+/, ""));
      blocks.push({ type: "ol", items });
    } else {
      para.push(line.trim());
    }
  }
  flush();
  return blocks;
}

export function Markdown({ source }: { source: string }) {
  const blocks = parse(source);
  return (
    <>
      {blocks.map((b, i) => {
        const key = `b${i}`;
        switch (b.type) {
          case "h2":
            return <h2 key={key}>{renderInline(b.text, key)}</h2>;
          case "h3":
            return <h3 key={key}>{renderInline(b.text, key)}</h3>;
          case "quote":
            return (
              <div key={key} className="notice green">
                <Icon name="info" />
                <span>{renderInline(b.text, key)}</span>
              </div>
            );
          case "ul":
            return (
              <ul key={key}>
                {b.items.map((t, j) => (
                  <li key={j}>{renderInline(t, `${key}-${j}`)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={key}>
                {b.items.map((t, j) => (
                  <li key={j}>{renderInline(t, `${key}-${j}`)}</li>
                ))}
              </ol>
            );
          default:
            return <p key={key}>{renderInline(b.text, key)}</p>;
        }
      })}
    </>
  );
}
