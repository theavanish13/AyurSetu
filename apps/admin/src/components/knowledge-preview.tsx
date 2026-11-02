import React from "react";

/**
 * Editor preview for the Knowledge Hub markdown subset. Mirrors the public site's renderer
 * (headings, lists, "> " callouts, **bold**, *italic*, `code`, [links](url)) using React elements only.
 */
const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/|#)/i;

function inline(text: string, prefix: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    const key = `${prefix}-${i++}`;
    if (t.startsWith("**")) out.push(<strong key={key}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith("`")) out.push(<code key={key} className="px-1 rounded bg-slate-100 text-[0.9em]">{t.slice(1, -1)}</code>);
    else if (t.startsWith("[")) {
      const [, label, href] = /\[([^\]]+)\]\(([^)\s]+)\)/.exec(t)!;
      out.push(
        SAFE_HREF.test(href) ? (
          <span key={key} className="text-emerald-700 underline">
            {label}
          </span>
        ) : (
          label
        ),
      );
    } else out.push(<em key={key}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function KnowledgePreview({ source }: { source: string }) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const nodes: React.ReactNode[] = [];
  let para: string[] = [];
  const flush = (k: number) => {
    if (para.length) nodes.push(<p key={`p${k}`}>{inline(para.join(" "), `p${k}`)}</p>);
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trimEnd();
    if (!line.trim()) {
      flush(i);
    } else if (/^###\s+/.test(line)) {
      flush(i);
      nodes.push(<h3 key={i} className="text-base font-bold mt-4">{inline(line.replace(/^###\s+/, ""), `h${i}`)}</h3>);
    } else if (/^##?\s+/.test(line)) {
      flush(i);
      nodes.push(<h2 key={i} className="text-lg font-bold mt-5">{inline(line.replace(/^##?\s+/, ""), `h${i}`)}</h2>);
    } else if (/^>\s?/.test(line)) {
      flush(i);
      const q = [line.replace(/^>\s?/, "")];
      while (i + 1 < lines.length && /^>\s?/.test(lines[i + 1])) q.push(lines[++i].replace(/^>\s?/, ""));
      nodes.push(
        <div key={i} className="my-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
          {inline(q.join(" "), `q${i}`)}
        </div>,
      );
    } else if (/^[-*]\s+/.test(line) || /^\d+[.)]\s+/.test(line)) {
      flush(i);
      const ordered = /^\d+[.)]\s+/.test(line);
      const re = ordered ? /^\d+[.)]\s+/ : /^[-*]\s+/;
      const items = [line.replace(re, "")];
      while (i + 1 < lines.length && re.test(lines[i + 1])) items.push(lines[++i].replace(re, ""));
      const Tag = ordered ? "ol" : "ul";
      nodes.push(
        <Tag key={i} className={`${ordered ? "list-decimal" : "list-disc"} pl-5 my-2 space-y-1`}>
          {items.map((t, j) => (
            <li key={j}>{inline(t, `l${i}-${j}`)}</li>
          ))}
        </Tag>,
      );
    } else {
      para.push(line.trim());
    }
  }
  flush(lines.length);

  return <div className="text-sm text-slate-800 leading-relaxed space-y-2">{nodes.length ? nodes : <p className="text-slate-400">Nothing to preview yet.</p>}</div>;
}
