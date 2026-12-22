"use client";

import { useState } from "react";
import {
  CESTER_ARCH_ASCII,
  cesterDetails,
  cesterServices,
  gradyDetails,
  profile,
} from "../../data/terminalData";

const TABS = [
  { id: "all", label: "ALL" },
  { id: "cester", label: "CESTER (5+1)" },
  { id: "arch", label: "ARCH" },
  { id: "grady", label: "GRADY" },
];

export default function ProjectsPane() {
  const [tab, setTab] = useState("all");

  return (
    <div className="space-y-3">
      {/* Sub-view tab bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <div className="flex flex-wrap gap-1" role="tablist" aria-label="Project views">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(e) => {
                  e.stopPropagation();
                  setTab(t.id);
                }}
                className={`cursor-pointer border px-2 py-0.5 text-[10px] font-semibold uppercase transition-colors ${
                  active
                    ? "border-[var(--pane-projects)] bg-[var(--pane-projects)] text-black"
                    : "border-white/15 text-[var(--term-muted)] hover:border-[var(--pane-projects)] hover:text-[var(--pane-projects)]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <span className="text-[10px] text-[var(--term-muted)]">
          2 SHIPPED SYSTEMS
        </span>
      </div>

      {/* Cester overview / full services */}
      {(tab === "all" || tab === "cester") && (
        <div className="space-y-2.5 border border-[var(--pane-projects)]/30 bg-black/50 p-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold text-[var(--pane-projects)] sm:text-[13px]">
                01. Cester — AI Code Testing Platform
              </h3>
              <p className="text-[10px] text-[var(--term-muted)]">
                {cesterDetails.period} · Java 21 · Spring Boot · Spring AI · Kafka · Redis · Next.js
              </p>
            </div>
            <div className="flex gap-3 text-[10px]">
              <a
                href={profile.links.cesterRepo}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--pane-projects)] underline underline-offset-2"
              >
                GitHub ↗
              </a>
              <a
                href={profile.links.cesterDemo}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--pane-projects)] underline underline-offset-2"
              >
                Demo ↗
              </a>
            </div>
          </div>

          <p className="text-[11px] text-[var(--term-fg)]/85">{cesterDetails.summary}</p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {cesterServices.map((svc) => (
              <div
                key={svc.name}
                className="border-l-2 border-[var(--pane-projects)]/60 bg-white/[0.02] px-2.5 py-1.5"
              >
                <p className="text-[11px] font-semibold">
                  <span className="text-[var(--pane-projects)]">{svc.name}</span>{" "}
                  <span className="text-[#facc15]">{svc.port}</span>
                </p>
                <p className="text-[10px] text-[var(--term-fg)]/75">{svc.role}</p>
                <p className="mt-0.5 text-[10px] leading-snug text-[var(--term-muted)]">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>

          {tab === "cester" && (
            <>
              <div className="border-t border-white/10 pt-2">
                <p className="mb-1 text-[10px] font-semibold tracking-widest text-[var(--pane-projects)]">
                  END-TO-END FLOWS
                </p>
                <ul className="space-y-1 text-[10px] text-[var(--term-fg)]/85">
                  {cesterDetails.flows.map((f, i) => (
                    <li key={f}>
                      <span className="text-[var(--pane-projects)]">0{i + 1}.</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-1 gap-2 border-t border-white/10 pt-2 sm:grid-cols-2">
                <div>
                  <p className="mb-0.5 text-[10px] font-semibold text-[#f87171]">
                    ERROR CODES &amp; GUARDS
                  </p>
                  {cesterDetails.errorHandling.map((e) => (
                    <p key={e} className="text-[10px] text-[var(--term-muted)]">
                      • {e}
                    </p>
                  ))}
                </div>
                <div>
                  <p className="mb-0.5 text-[10px] font-semibold text-[#60a5fa]">
                    DOCKER &amp; PERSISTENCE
                  </p>
                  <p className="text-[10px] text-[var(--term-muted)]">{cesterDetails.infra}</p>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Architecture ASCII topology */}
      {(tab === "all" || tab === "arch") && (
        <div className="border border-white/10 bg-black/70 p-2.5">
          <p className="mb-1 text-[10px] font-semibold tracking-widest text-[var(--pane-projects)]">
            CESTER TOPOLOGY // PORTS &amp; KAFKA TOPICS
          </p>
          <pre className="overflow-x-auto text-[10px] leading-[1.45] text-[var(--term-fg)]">
            {CESTER_ARCH_ASCII.join("\n")}
          </pre>
        </div>
      )}

      {/* Grady */}
      {(tab === "all" || tab === "grady") && (
        <div className="space-y-2 border border-[var(--pane-projects)]/25 bg-black/50 p-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold text-[var(--pane-projects)] sm:text-[13px]">
                02. Grady — Collaborative Grading Tool ({gradyDetails.badge})
              </h3>
              <p className="text-[10px] text-[var(--term-muted)]">
                {gradyDetails.period} · {gradyDetails.stack}
              </p>
            </div>
            <div className="flex gap-3 text-[10px]">
              <a
                href={profile.links.gradyRepo}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--pane-projects)] underline underline-offset-2"
              >
                GitHub ↗
              </a>
              <a
                href={profile.links.gradyDemo}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--pane-projects)] underline underline-offset-2"
              >
                Demo ↗
              </a>
              <a
                href={profile.links.hackxfusionCert}
                target="_blank"
                rel="noreferrer"
                className="text-[#f472b6] underline underline-offset-2"
              >
                Cert ↗
              </a>
            </div>
          </div>
          <p className="text-[11px] text-[var(--term-fg)]/85">{gradyDetails.summary}</p>
          <ul className="space-y-0.5 text-[10px] text-[var(--term-muted)]">
            {gradyDetails.highlights.map((h) => (
              <li key={h}>• {h}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
