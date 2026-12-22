"use client";

export default function PaneFrame({
  id,
  pid,
  title,
  command,
  color,
  focused = false,
  expanded = false,
  onFocus,
  onToggleExpand,
  className = "",
  children,
}) {
  function handlePaneClick(event) {
    if (expanded) {
      onFocus?.();
      return;
    }
    const target = event.target;
    if (target instanceof Element && target.closest("a, button, input, textarea")) {
      return;
    }
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) {
      return;
    }
    onFocus?.();
    onToggleExpand?.();
  }

  return (
    <section
      id={`pane-${id}`}
      onClick={handlePaneClick}
      style={{
        "--pane-color": color,
        borderColor: focused ? color : "rgba(255, 255, 255, 0.14)",
        boxShadow: focused ? `0 0 0 1px ${color}40 inset, 0 0 18px ${color}14` : "none",
      }}
      className={`flex min-h-0 flex-col overflow-hidden border bg-[var(--term-panel)] transition-[border-color,box-shadow] duration-200 ${
        !expanded ? "cursor-pointer hover:brightness-110" : ""
      } ${className}`}
    >
      {/* Colored tmux/hollywood pane header */}
      <div
        className="flex shrink-0 items-center justify-between gap-2 border-b px-2.5 py-1 text-[10px] leading-none"
        style={{
          borderColor: `${color}45`,
          backgroundColor: focused ? `${color}22` : `${color}10`,
        }}
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="shrink-0 px-1 py-0.5 font-bold text-black"
            style={{ backgroundColor: color }}
          >
            {pid}
          </span>
          <span className="truncate font-semibold tracking-wide" style={{ color }}>
            {title}
          </span>
          {command && (
            <span className="hidden truncate text-[var(--term-muted)] xl:inline">
              — {command}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: color, opacity: focused ? 1 : 0.45 }}
          />
          {onToggleExpand && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleExpand();
              }}
              aria-label={expanded ? `Restore ${title} pane` : `Maximize ${title} pane`}
              className="cursor-pointer border px-1.5 py-0.5 text-[9px] font-semibold uppercase transition-colors hover:bg-white/10"
              style={{ borderColor: `${color}55`, color }}
            >
              {expanded ? "[-]" : "[+]"}
            </button>
          )}
        </div>
      </div>

      {/* Scrollable pane body */}
      <div className="pane-scroll min-h-0 flex-1 overflow-y-auto p-2.5 text-[11px] leading-relaxed sm:p-3 sm:text-[12px]">
        {children}
      </div>
    </section>
  );
}
