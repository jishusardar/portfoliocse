"use client";

function TechIcon({ name }) {
  switch (name) {
    case "cpp":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 1.8 3 7v10l9 5.2 9-5.2V7l-9-5.2Zm0 4.4a5.8 5.8 0 0 1 4.9 2.7l-2.3 1.4a3.1 3.1 0 1 0 0 3.4l2.3 1.4A5.8 5.8 0 1 1 12 6.2Zm4.7 4.7h.8v.8h.8v.8h-.8v.8h-.8v-.8h-.8v-.8h.8v-.8Zm3.1 0h.8v.8h.8v.8h-.8v.8h-.8v-.8H19v-.8h.8v-.8Z" />
        </svg>
      );
    case "java":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 15h10v2a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-2Z" />
          <path d="M16 15.5h1.5a2 2 0 1 1 0 4H16" />
          <path d="M9 11.5c0-1.5 1.5-2 1.5-3.5S9 6 9 4.5" />
          <path d="M13 11.5c0-1.5 1.5-2 1.5-3.5S13 6 13 4.5" />
        </svg>
      );
    case "spring":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="#6DB33F" aria-hidden="true">
          <path d="M20.2 3.5a9.8 9.8 0 0 1-1.9 2.7A9.9 9.9 0 0 0 3.6 18.6l-.6.7A10 10 0 0 0 19.6 19c1.9-2.8 2.1-8.3.6-15.5ZM7.9 18.5a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Zm10.7-2.6c-2.3 3-7.2 2-10.3 2.1 0 0-.6 0-1.1.1 0 0 .2-.1.5-.2 2.2-.8 3.2-.9 4.6-1.6 2.5-1.3 5-4 5.5-6.9-.9 2.7-3.8 5-6.4 6-1.8.7-5 1.3-5 1.3l-.1-.1C4.5 14.5 4.4 9.5 7.4 7.7c1.8-1.1 3.7-1.2 5.9-1.4 2.3-.2 5-.6 6.8-2.3.5 4 .5 9.1-1.5 11.9Z" />
        </svg>
      );
    case "next":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.9 14.8L9.6 8.3v7.5H8.2V6.6h1.6l6.7 9a8.3 8.3 0 0 1-.6 1.2Zm.2-5.4h-1.4V6.6h1.4v4.8Z" />
        </svg>
      );
    case "mysql":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "mariadb":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" />
          <path d="M5.5 6.5v10.5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5V6.5" />
          <path d="M9 12.5c1.5-1.5 4.5-1.5 6 0" />
        </svg>
      );
    case "postgres":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 18V9a5 5 0 0 1 10 0v9" />
          <path d="M12 13v7" />
          <circle cx="9.5" cy="9" r="0.8" fill="currentColor" />
          <circle cx="14.5" cy="9" r="0.8" fill="currentColor" />
          <path d="M4.5 10.5c0-2 1-3.5 2.5-3.5" />
          <path d="M19.5 10.5c0-2-1-3.5-2.5-3.5" />
        </svg>
      );
    case "kafka":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="9" cy="12" r="2.6" />
          <circle cx="9" cy="4.5" r="2" />
          <circle cx="9" cy="19.5" r="2" />
          <circle cx="17.5" cy="7.5" r="2" />
          <circle cx="17.5" cy="16.5" r="2" />
          <path d="M9 6.5v2.9M9 14.6v2.9M11.3 10.8l4.4-2.3M11.3 13.2l4.4 2.3" />
        </svg>
      );
    case "redis":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </svg>
      );
    case "docker":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4 11h3v3H4v-3Zm3.6 0h3v3h-3v-3Zm3.6 0h3v3h-3v-3ZM7.6 7.5h3v3h-3v-3Zm3.6 0h3v3h-3v-3Zm3.6 3.5h3v3h-3v-3Zm6.4 1.6c-.6-.4-1.7-.5-2.6-.3-.1-.9-.7-1.7-1.5-2.2l-.5-.3-.3.5c-.4.7-.5 1.9-.2 2.7-.3.2-.8.4-1.5.4H2.3l-.1.6c-.2 2 .3 4.3 1.7 5.8C5.2 21.1 7.1 21.7 9.5 21.7c4.9 0 8.5-2.3 10.2-6.5.7 0 2.1.1 2.9-1.4l.1-.3-.5-.9Z" />
        </svg>
      );
    case "python":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S3.8 6 3.8 10.1s2.4 3.9 2.4 3.9h1.4v-1.9s-.1-2.4 2.3-2.4h3.9s2.2 0 2.2-2.2V4.1S16.4 2 11.9 2Zm-1.2 1.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6ZM12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6s2.7.3 2.7-3.8-2.4-3.9-2.4-3.9h-1.4v1.9s.1 2.4-2.3 2.4h-3.9S8 14.3 8 16.5v3.4S7.6 22 12.1 22Zm1.2-1.3a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" />
        </svg>
      );
    case "lua":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="11.5" cy="12.5" r="7.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="14" cy="10" r="2" />
          <circle cx="19.5" cy="5.5" r="2" />
        </svg>
      );
    case "css3":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m3 2 1.6 18L12 22l7.4-2L21 2H3Zm14.3 6.2H8.4l.2 2.2h8.5l-.6 6.7L12 18.4l-4.5-1.3-.3-3.4h2.2l.2 1.7 2.4.7 2.4-.7.3-2.9H6.8L6.2 6h11.3l-.2 2.2Z" />
        </svg>
      );
    case "html5":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m3 2 1.6 18L12 22l7.4-2L21 2H3Zm14.2 5.9H8.8l.2 2.2h8l-.6 6.5-4.4 1.3-4.4-1.3-.3-3.3h2.1l.2 1.6 2.4.7 2.4-.7.2-2.6H7l-.5-6.6h10.9l-.2 2.2Z" />
        </svg>
      );
    case "tailwind":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
        </svg>
      );
    default:
      return null;
  }
}

const TECH_BADGES = [
  { label: "C++", icon: "cpp", bg: "#00599C", fg: "#FFFFFF" },
  { label: "JAVA", icon: "java", bg: "#ED8B00", fg: "#FFFFFF" },
  { label: "SPRINGBOOT", icon: "spring", bg: "#000000", fg: "#FFFFFF", border: "rgba(109,179,63,0.45)" },
  { label: "KAFKA", icon: "kafka", bg: "#231F20", fg: "#FFFFFF", border: "rgba(255,255,255,0.22)" },
  { label: "REDIS", icon: "redis", bg: "#DC382D", fg: "#FFFFFF" },
  { label: "NEXT", icon: "next", bg: "#000000", fg: "#FFFFFF", border: "rgba(255,255,255,0.28)" },
  { label: "MYSQL", icon: "mysql", bg: "#4479A1", fg: "#FFFFFF" },
  { label: "MARIADB", icon: "mariadb", bg: "#003545", fg: "#FFFFFF" },
  { label: "POSTGRES", icon: "postgres", bg: "#336791", fg: "#FFFFFF" },
  { label: "DOCKER", icon: "docker", bg: "#2496ED", fg: "#FFFFFF" },
  { label: "PYTHON", icon: "python", bg: "#3776AB", fg: "#FFFFFF" },
  { label: "LUA", icon: "lua", bg: "#2C2D72", fg: "#FFFFFF" },
  { label: "CSS3", icon: "css3", bg: "#1572B6", fg: "#FFFFFF" },
  { label: "HTML5", icon: "html5", bg: "#E34F26", fg: "#FFFFFF" },
  { label: "TAILWINDCSS", icon: "tailwind", bg: "#38B2AC", fg: "#FFFFFF" },
];

export default function TechStackBadges() {
  return (
    <div className="space-y-2 border-t border-white/[0.08] pt-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[var(--term-fg)]">
          <span className="text-[var(--pane-about)]">&gt;_</span>
          <span>Tech Stack:</span>
        </p>
        <span className="text-[9px] text-[var(--term-muted)]">
          {TECH_BADGES.length} MODULES
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {TECH_BADGES.map((badge) => (
          <span
            key={badge.label}
            style={{
              backgroundColor: badge.bg,
              color: badge.fg,
              borderColor: badge.border ?? "rgba(255,255,255,0.08)",
            }}
            className="inline-flex items-center gap-1.5 border px-2 py-1 text-[9px] font-bold tracking-[0.12em] uppercase transition-transform duration-150 hover:-translate-y-0.5"
          >
            <TechIcon name={badge.icon} />
            <span>{badge.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
