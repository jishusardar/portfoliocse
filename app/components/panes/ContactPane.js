"use client";

import { useState } from "react";
import { profile } from "../../data/terminalData";

function CopyBtn({ value }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy(e) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement("textarea");
      el.value = value;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="cursor-pointer border border-[var(--pane-contact)]/40 px-1.5 py-0.5 text-[9px] uppercase text-[var(--pane-contact)] transition-colors hover:bg-[var(--pane-contact)] hover:text-black"
    >
      {copied ? "OK✓" : "CPY"}
    </button>
  );
}

export default function ContactPane() {
  return (
    <div className="space-y-2.5 text-[11px]">
      <div className="flex items-center justify-between gap-2 border border-white/10 bg-black/50 px-2 py-1.5">
        <a
          href={`mailto:${profile.email}`}
          className="truncate text-[var(--pane-contact)] hover:underline"
        >
          {profile.email}
        </a>
        <CopyBtn value={profile.email} />
      </div>

      <div className="flex items-center justify-between gap-2 border border-white/10 bg-black/50 px-2 py-1.5">
        <span className="truncate text-[var(--term-fg)]">{profile.phone}</span>
        <CopyBtn value={profile.phone} />
      </div>

      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="border border-white/12 px-2 py-1 text-center text-[var(--term-fg)]/85 transition-colors hover:border-[var(--pane-contact)] hover:text-[var(--pane-contact)]"
        >
          GitHub ↗
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="border border-white/12 px-2 py-1 text-center text-[var(--term-fg)]/85 transition-colors hover:border-[var(--pane-contact)] hover:text-[var(--pane-contact)]"
        >
          LinkedIn ↗
        </a>
        <a
          href={profile.links.leetcode}
          target="_blank"
          rel="noreferrer"
          className="border border-white/12 px-2 py-1 text-center text-[var(--term-fg)]/85 transition-colors hover:border-[var(--pane-contact)] hover:text-[var(--pane-contact)]"
        >
          LeetCode ↗
        </a>
        <a
          href={profile.links.gfg}
          target="_blank"
          rel="noreferrer"
          className="border border-white/12 px-2 py-1 text-center text-[var(--term-fg)]/85 transition-colors hover:border-[var(--pane-contact)] hover:text-[var(--pane-contact)]"
        >
          GFG ↗
        </a>
      </div>

      <a
        href={profile.resumePath}
        download={profile.resumeFileName}
        className="block w-full bg-[var(--pane-contact)] py-1.5 text-center text-[10px] font-bold uppercase tracking-widest text-black transition-opacity hover:opacity-90"
      >
        Download JISHU_SARDAR_CV.pdf ↓
      </a>
    </div>
  );
}
