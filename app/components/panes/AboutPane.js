"use client";

import { ASCII_BANNER, profile } from "../../data/terminalData";
import TechStackBadges from "../TechStackBadges";

export default function AboutPane() {
  return (
    <div className="space-y-2.5">
      <pre className="overflow-x-auto text-[7px] leading-[1.1] text-[var(--pane-about)] sm:text-[8px]">
        {ASCII_BANNER.join("\n")}
      </pre>

      <div className="border-l-2 border-[var(--pane-about)] pl-2.5">
        <p className="text-sm font-bold text-[var(--term-fg)]">{profile.name}</p>
        <p className="text-[11px] text-[var(--pane-about)]">{profile.role}</p>
      </div>

      <dl className="grid grid-cols-[68px_1fr] gap-x-2 gap-y-1 text-[11px]">
        <dt className="text-[var(--term-muted)]">DEGREE</dt>
        <dd className="text-[var(--term-fg)]">B.Tech CSE (2023–2027)</dd>
        <dt className="text-[var(--term-muted)]">COLLEGE</dt>
        <dd className="text-[var(--term-fg)]/90">GCETTB, Berhampore</dd>
        <dt className="text-[var(--term-muted)]">UNIV</dt>
        <dd className="text-[var(--term-muted)]">MAKAUT, W.B.</dd>
        <dt className="text-[var(--term-muted)]">LOC</dt>
        <dd className="text-[var(--term-fg)]/85">{profile.location}</dd>
      </dl>

      <p className="border-t border-white/[0.06] pt-2 text-[11px] text-[var(--term-muted)]">
       <TechStackBadges />
      </p>
    </div>
  );
}
