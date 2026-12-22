"use client";

import { useRef, useState } from "react";
import { coursework, education } from "../../data/terminalData";

export default function EducationPane() {
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  function handleScroll() {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = 236;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIdx(Math.min(Math.max(idx, 0), education.length - 1));
  }

  function scrollByDir(dir, event) {
    event.stopPropagation();
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 240, behavior: "smooth" });
  }

  function scrollToIndex(idx, event) {
    event.stopPropagation();
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * 240, behavior: "smooth" });
    setActiveIdx(idx);
  }

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Header & horizontal scroll controls */}
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[var(--pane-education)]" />
            <span className="text-[9px] font-semibold tracking-[0.18em] uppercase text-[var(--pane-education)]">
              TIMELINE · {String(activeIdx + 1).padStart(2, "0")}/
              {String(education.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="mr-1 hidden text-[9px] text-[var(--term-dim)] sm:inline">
              SCROLL →
            </span>
            <button
              type="button"
              onClick={(e) => scrollByDir(-1, e)}
              aria-label="Scroll education left"
              className="flex h-5 w-5 cursor-pointer items-center justify-center border border-[var(--pane-education)]/35 bg-black/70 text-[11px] leading-none text-[var(--pane-education)] transition-colors hover:bg-[var(--pane-education)] hover:text-black"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(e) => scrollByDir(1, e)}
              aria-label="Scroll education right"
              className="flex h-5 w-5 cursor-pointer items-center justify-center border border-[var(--pane-education)]/35 bg-black/70 text-[11px] leading-none text-[var(--pane-education)] transition-colors hover:bg-[var(--pane-education)] hover:text-black"
            >
              ›
            </button>
          </div>
        </div>

        {/* Horizontal scroll-snap education timeline cards */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="pane-scroll flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2"
        >
          {education.map((e, idx) => (
            <article
              key={e.degree}
              className="group relative flex min-w-[228px] shrink-0 snap-start flex-col justify-between border border-[var(--pane-education)]/30 bg-gradient-to-br from-[var(--pane-education)]/[0.08] via-black/80 to-black/95 p-3 transition-colors hover:border-[var(--pane-education)]"
            >
              {/* Top glowing hairline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[var(--pane-education)] via-[var(--pane-education)]/50 to-transparent"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="border border-[var(--pane-education)]/40 bg-[var(--pane-education)]/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[var(--pane-education)]">
                    EDU.0{idx + 1}
                  </span>
                  <span className="tabular-nums text-[9px] text-[var(--term-muted)]">
                    {e.year}
                  </span>
                </div>

                <h3 className="mt-2.5 text-[12px] font-bold tracking-tight text-[var(--term-fg)]">
                  {e.degree}
                </h3>
                <p className="mt-1 text-[10px] leading-snug text-[var(--term-muted)]">
                  {e.institute}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2">
                <span className="text-[9px] uppercase tracking-widest text-[var(--term-dim)]">
                  STATUS
                </span>
                <span className="border border-[var(--pane-education)]/35 bg-black/80 px-2 py-0.5 text-[10px] font-semibold text-[var(--pane-education)]">
                  {e.score}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Minimal clickable progress pips */}
        <div className="mt-1 flex items-center gap-1.5">
          {education.map((e, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={e.degree}
                type="button"
                aria-label={`Jump to ${e.degree}`}
                onClick={(ev) => scrollToIndex(idx, ev)}
                className={`h-1 cursor-pointer transition-all duration-200 ${
                  active
                    ? "w-6 bg-[var(--pane-education)]"
                    : "w-2 bg-white/15 hover:bg-white/35"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Key Coursework */}
      <div className="border-t border-white/[0.08] pt-2">
        <p className="mb-1 text-[9px] font-semibold tracking-widest text-[var(--pane-education)]">
          KEY COURSEWORK
        </p>
        <div className="flex flex-wrap gap-1">
          {coursework.map((c) => (
            <span
              key={c}
              className="border border-[var(--pane-education)]/30 bg-[var(--pane-education)]/[0.07] px-1.5 py-0.5 text-[9px] text-[var(--term-fg)]/85"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
