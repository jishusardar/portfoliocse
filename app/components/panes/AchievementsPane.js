"use client";

import { achievements } from "../../data/terminalData";

export default function AchievementsPane() {
  return (
    <div className="space-y-2">
      {achievements.map((item) => (
        <div
          key={item.title}
          className="border-l-2 border-[var(--pane-achievements)] pl-2.5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-1">
            <p className="text-[11px] font-bold text-[var(--term-fg)]">
              {item.title}
            </p>
            <span className="text-[9px] text-[var(--pane-achievements)]">
              {item.year}
            </span>
          </div>
          <p className="text-[10px] leading-snug text-[var(--term-muted)]">
            {item.detail}
          </p>
          {item.links.length > 0 && (
            <div className="mt-0.5 flex flex-wrap gap-3 text-[10px]">
              {item.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--pane-achievements)] underline underline-offset-2"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
