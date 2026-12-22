"use client";

import { skillMeters } from "../../data/terminalData";

function renderBar(level) {
  const total = 10;
  const filled = Math.round((level / 100) * total);
  return `${"█".repeat(filled)}${"░".repeat(total - filled)}`;
}

export default function SkillsPane() {
  return (
    <div className="space-y-2">
      {skillMeters.map((skill) => (
        <div key={skill.group} className="space-y-0.5">
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="font-bold text-[var(--pane-skills)]">{skill.group}</span>
            <span className="tabular-nums text-[var(--pane-skills)]/85">
              [{renderBar(skill.level)}] {skill.level}%
            </span>
          </div>
          <p className="text-[10px] leading-snug text-[var(--term-fg)]/80">
            {skill.items}
          </p>
        </div>
      ))}
    </div>
  );
}
