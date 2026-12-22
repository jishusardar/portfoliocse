"use client";

import { leadership } from "../../data/terminalData";

export default function LeadershipPane() {
  return (
    <div className="space-y-2.5">
      {leadership.map((item) => (
        <div
          key={item.role}
          className="border-l-2 border-[var(--pane-leadership)] pl-2.5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-1">
            <p className="text-[11px] font-bold text-[var(--term-fg)]">
              {item.role}
            </p>
            <span className="text-[9px] text-[var(--pane-leadership)]">
              {item.period}
            </span>
          </div>
          <p className="text-[10px] font-medium text-[var(--pane-leadership)]/90">
            {item.org}
          </p>
          <p className="mt-0.5 text-[10px] leading-snug text-[var(--term-muted)]">
            {item.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
