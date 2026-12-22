"use client";

import { useEffect, useState } from "react";
import { QUICK_COMMANDS, profile } from "../data/terminalData";
import PaneFrame from "./panes/PaneFrame";
import AboutPane from "./panes/AboutPane";
import ProjectsPane from "./panes/ProjectsPane";
import SkillsPane from "./panes/SkillsPane";
import AchievementsPane from "./panes/AchievementsPane";
import EducationPane from "./panes/EducationPane";
import LeadershipPane from "./panes/LeadershipPane";
import ContactPane from "./panes/ContactPane";
import ContactMePane from "./panes/ContactMePane";

const PANES = {
  about: {
    id: "about",
    pid: "01",
    title: "about.sh",
    command: "whoami",
    color: "var(--pane-about)",
    Component: AboutPane,
  },
  projects: {
    id: "projects",
    pid: "02",
    title: "projects.md",
    command: "cester + grady",
    color: "var(--pane-projects)",
    Component: ProjectsPane,
  },
  skills: {
    id: "skills",
    pid: "03",
    title: "skills.htop",
    command: "htop --stack",
    color: "var(--pane-skills)",
    Component: SkillsPane,
  },
  achievements: {
    id: "achievements",
    pid: "04",
    title: "achievements.log",
    command: "awards --list",
    color: "var(--pane-achievements)",
    Component: AchievementsPane,
  },
  education: {
    id: "education",
    pid: "05",
    title: "education.tbl",
    command: "cat edu",
    color: "var(--pane-education)",
    Component: EducationPane,
  },
  leadership: {
    id: "leadership",
    pid: "06",
    title: "leadership.log",
    command: "roles",
    color: "var(--pane-leadership)",
    Component: LeadershipPane,
  },
  contact: {
    id: "contact",
    pid: "07",
    title: "contact.sh",
    command: "uplink",
    color: "var(--pane-contact)",
    Component: ContactPane,
  },
  contactMe: {
    id: "contactMe",
    pid: "08",
    title: "contact-me.sh",
    command: "send message",
    color: "var(--pane-live)",
    Component: ContactMePane,
  },
};

export default function HollywoodDashboard() {
  const [focused, setFocused] = useState("projects");
  const [expanded, setExpanded] = useState(null);
  const [scanlines, setScanlines] = useState(true);
  const [clock, setClock] = useState("--:--:-- IST");
  const [cmdInput, setCmdInput] = useState("");
  const [statusMsg, setStatusMsg] = useState("layout: tiled (click any pane to open full screen)");

  useEffect(() => {
    const tick = () => {
      try {
        const str = new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }).format(new Date());
        setClock(`${str} IST`);
      } catch {
        setClock("UTC+05:30");
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Esc exits maximized pane
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && expanded) {
        setExpanded(null);
        setStatusMsg("layout: tiled");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  function selectPane(paneId, shouldExpand = false) {
    setFocused(paneId);
    if (shouldExpand) {
      setExpanded((prev) => (prev === paneId ? null : paneId));
      setStatusMsg(`pane: ${PANES[paneId].title}`);
    } else {
      setExpanded(null);
      setStatusMsg(`focus: ${PANES[paneId].title}`);
      const el = document.getElementById(`pane-${paneId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function handleCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    setCmdInput("");
    if (!cmd) return;

    if (cmd === "reset" || cmd === "tile" || cmd === "all") {
      setExpanded(null);
      setStatusMsg("layout: tiled (all panes visible)");
      return;
    }

    if (cmd === "cv" || cmd === "resume") {
      const a = document.createElement("a");
      a.href = profile.resumePath;
      a.download = profile.resumeFileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setStatusMsg("downloading JISHU_SARDAR_CV.pdf");
      return;
    }

    if (PANES[cmd]) {
      selectPane(cmd, true);
      return;
    }

    setStatusMsg(`unknown: '${cmd}' (try: about, projects, skills, achievements, education, leadership, contact, reset)`);
  }

  const renderPane = (id, extraClass = "") => {
    const p = PANES[id];
    const Comp = p.Component;
    return (
      <PaneFrame
        key={p.id}
        id={p.id}
        pid={p.pid}
        title={p.title}
        command={p.command}
        color={p.color}
        focused={focused === p.id}
        expanded={expanded === p.id}
        onFocus={() => setFocused(p.id)}
        onToggleExpand={() => selectPane(p.id, true)}
        className={extraClass}
      >
        <Comp />
      </PaneFrame>
    );
  };

  return (
    <div className="relative flex min-h-dvh flex-col bg-[var(--term-bg)] text-[var(--term-fg)] lg:h-dvh lg:overflow-hidden">
      {scanlines && (
        <div
          aria-hidden="true"
          className="crt-scanlines pointer-events-none fixed inset-0 z-30 opacity-55"
        />
      )}
      <div
        aria-hidden="true"
        className="crt-vignette pointer-events-none fixed inset-0 z-30"
      />

      {/* Top Hollywood / tmux session header */}
      <header className="relative z-40 flex shrink-0 items-center justify-between gap-2 border-b border-white/15 bg-[var(--term-bar)] px-2.5 py-1.5 text-[10px] sm:px-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 bg-[var(--byobu-bg)] px-1.5 py-0.5 font-bold text-[var(--byobu-fg)]">
            jishu@portfolio
          </span>
          <span className="hidden truncate font-semibold text-[#34d399] sm:inline">
            [0:resume*]
          </span>
          <span className="hidden truncate text-[var(--term-muted)] md:inline">
            {profile.name} · 800+ DSA · 100% NQT · Spring Boot · Spring AI
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScanlines((s) => !s)}
            className="hidden cursor-pointer border border-white/15 px-1.5 py-0.5 text-[9px] uppercase text-[var(--term-muted)] hover:border-[var(--term-accent)] hover:text-[var(--term-accent)] md:inline"
          >
            crt:{scanlines ? "on" : "off"}
          </button>
          <a
            href={profile.resumePath}
            download={profile.resumeFileName}
            className="bg-[var(--term-accent)] px-2 py-0.5 text-[9px] font-bold uppercase text-black transition-opacity hover:opacity-90"
          >
            CV.PDF ↓
          </a>
        </div>
      </header>

      {/* Main Hollywood Tiled Split-Pane Grid */}
      <main className="relative z-10 flex min-h-0 flex-1 flex-col p-1.5 sm:p-2">
        {expanded ? (
          <div className="flex min-h-[70vh] flex-1 flex-col pane-in">
            {renderPane(expanded, "flex-1")}
          </div>
        ) : (
          <div className="grid flex-1 grid-cols-1 gap-1.5 md:grid-cols-2 lg:min-h-0 lg:grid-cols-12 lg:grid-rows-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.85fr)]">
            {/* Mobile DOM order follows resume flow (01->08); desktop uses explicit tmux grid placement */}
            {renderPane("about", "lg:col-start-1 lg:col-span-3 lg:row-start-1 lg:row-span-1")}
            {renderPane("projects", "md:col-span-2 lg:col-start-4 lg:col-span-6 lg:row-start-1 lg:row-span-2")}
            {renderPane("skills", "lg:col-start-1 lg:col-span-3 lg:row-start-2 lg:row-span-1")}
            {renderPane("achievements", "lg:col-start-10 lg:col-span-3 lg:row-start-1 lg:row-span-1")}
            {renderPane("education", "lg:col-start-10 lg:col-span-3 lg:row-start-2 lg:row-span-1")}
            {renderPane("leadership", "lg:col-start-4 lg:col-span-4 lg:row-start-3 lg:row-span-1")}
            {renderPane("contact", "lg:col-start-1 lg:col-span-3 lg:row-start-3 lg:row-span-1")}
            {renderPane("contactMe", "md:col-span-2 lg:col-start-8 lg:col-span-5 lg:row-start-3 lg:row-span-1")}
          </div>
        )}
      </main>

      {/* Bottom Byobu / tmux status bar + mini command input */}
      <footer className="relative z-40 flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[var(--term-bar)] px-2 py-1 text-[10px]">
        <div className="flex items-center gap-1 overflow-x-auto">
          <span className="shrink-0 bg-[var(--byobu-bg)] px-1.5 py-0.5 font-bold text-[var(--byobu-fg)]">
            WIN
          </span>
          {QUICK_COMMANDS.map((cmd, idx) => {
            const active = expanded === cmd || (!expanded && focused === cmd);
            return (
              <button
                key={cmd}
                type="button"
                onClick={() => selectPane(cmd, true)}
                className={`shrink-0 cursor-pointer px-1.5 py-0.5 uppercase transition-colors ${
                  active
                    ? "bg-white font-bold text-black"
                    : "text-[var(--term-muted)] hover:bg-white/10 hover:text-white"
                }`}
              >
                {idx}:{cmd}
              </button>
            );
          })}
          {expanded && (
            <button
              type="button"
              onClick={() => {
                setExpanded(null);
                setStatusMsg("layout: tiled");
              }}
              className="shrink-0 cursor-pointer border border-[var(--term-accent)] px-1.5 py-0.5 font-bold uppercase text-[var(--term-accent)]"
            >
              esc:tile
            </button>
          )}
        </div>

        <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand(cmdInput);
            }}
            className="flex flex-1 items-center gap-1.5 border border-white/15 bg-black px-2 py-0.5 sm:w-52 sm:flex-none"
          >
            <span className="text-[var(--term-accent)]">:</span>
            <input
              type="text"
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
              placeholder="focus pane / reset / cv"
              aria-label="Quick pane command"
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent text-[10px] text-white placeholder:text-[var(--term-dim)] focus:outline-none"
            />
          </form>

          <span className="hidden truncate text-[var(--term-dim)] xl:inline">
            {statusMsg}
          </span>
          <span className="shrink-0 tabular-nums font-semibold text-[var(--term-accent)]">
            {clock}
          </span>
        </div>
      </footer>
    </div>
  );
}
