"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/shared/icons-sprite";
import type { ChecklistGroup } from "@/lib/api/knowledge";

/** Interactive, printable checklist. Progress is kept per-browser only (never sent to the server). */
export function ChecklistView({ slug, groups }: { slug: string; groups: ChecklistGroup[] }) {
  const storageKey = `as-checklist:${slug}`;
  const [done, setDone] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) setDone(new Set(JSON.parse(raw) as string[]));
    } catch {
      /* storage unavailable: start unticked */
    }
  }, [storageKey]);

  const persist = (next: Set<string>) => {
    setDone(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...next]));
    } catch {
      /* ignore */
    }
  };

  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    persist(next);
  };

  const total = useMemo(() => groups.reduce((n, g) => n + g.items.length, 0), [groups]);
  const count = useMemo(
    () => groups.reduce((n, g, gi) => n + g.items.filter((_, ii) => done.has(`${gi}:${ii}`)).length, 0),
    [groups, done],
  );
  const pct = total ? Math.round((count / total) * 100) : 0;

  return (
    <div className="kh-checklist">
      <div className="kh-progress no-print">
        <div style={{ flex: 1 }}>
          <div className="kh-progress-label">
            <b>
              {count} of {total} ready
            </b>
            <span className="muted">{pct}%</span>
          </div>
          <div className="kh-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Checklist progress">
            <span style={{ width: `${pct}%` }} />
          </div>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
          Print
        </button>
        {count > 0 && (
          <button type="button" className="btn btn-outline btn-sm" onClick={() => persist(new Set())}>
            Reset
          </button>
        )}
      </div>

      {groups.map((g, gi) => (
        <fieldset key={g.group} className="kh-group">
          <legend>{g.group}</legend>
          {g.items.map((item, ii) => {
            const id = `${gi}:${ii}`;
            const checked = done.has(id);
            return (
              <label key={id} className={`kh-item ${checked ? "is-done" : ""}`}>
                <input type="checkbox" checked={checked} onChange={() => toggle(id)} />
                <span className="kh-box" aria-hidden="true">
                  {checked && <Icon name="check" />}
                </span>
                <span>{item}</span>
              </label>
            );
          })}
        </fieldset>
      ))}
    </div>
  );
}
