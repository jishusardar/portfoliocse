"use client";

import { useState } from "react";
import { profile } from "../../data/terminalData";

export default function ContactMePane() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim()) {
      setStatus("error: message cannot be empty");
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const bodyText = [
      name.trim() ? `From: ${name.trim()}` : null,
      email.trim() ? `Reply-To: ${email.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    const mailto = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailto;
    setStatus("ok: opening mail client with drafted message");
  }

  async function handleCopyMessage(e) {
    e.stopPropagation();
    const text = [
      `To: ${profile.email}`,
      name.trim() ? `From: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      message.trim() ? `\n${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setStatus("ok: message copied to clipboard");
  }

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-2 text-[10px]">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <label className="flex flex-col gap-0.5">
          <span className="text-[9px] font-semibold tracking-widest text-[var(--pane-live)]">
            NAME
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status) setStatus("");
            }}
            placeholder="Your name"
            className="border border-white/15 bg-black/70 px-2 py-1 text-[10px] text-[var(--term-fg)] placeholder:text-[var(--term-dim)] focus:border-[var(--pane-live)] focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-0.5">
          <span className="text-[9px] font-semibold tracking-widest text-[var(--pane-live)]">
            EMAIL
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status) setStatus("");
            }}
            placeholder="you@example.com"
            className="border border-white/15 bg-black/70 px-2 py-1 text-[10px] text-[var(--term-fg)] placeholder:text-[var(--term-dim)] focus:border-[var(--pane-live)] focus:outline-none"
          />
        </label>
      </div>

      <label className="flex min-h-[44px] flex-1 flex-col gap-0.5">
        <span className="text-[9px] font-semibold tracking-widest text-[var(--pane-live)]">
          MESSAGE
        </span>
        <textarea
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status) setStatus("");
          }}
          rows={2}
          placeholder="Say hello, share a role, or ask about Cester..."
          className="h-full min-h-[38px] resize-none border border-white/15 bg-black/70 px-2 py-1 text-[10px] text-[var(--term-fg)] placeholder:text-[var(--term-dim)] focus:border-[var(--pane-live)] focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div className="flex items-center gap-1.5">
          <button
            type="submit"
            className="cursor-pointer bg-[var(--pane-live)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-black transition-opacity hover:opacity-90"
          >
            Send Email →
          </button>
          <button
            type="button"
            onClick={handleCopyMessage}
            className="cursor-pointer border border-[var(--pane-live)]/50 px-2 py-1 text-[9px] uppercase tracking-wider text-[var(--pane-live)] transition-colors hover:bg-[var(--pane-live)] hover:text-black"
          >
            Copy
          </button>
        </div>

        <span
          aria-live="polite"
          className={`truncate text-[9px] ${
            status.startsWith("error")
              ? "text-red-400"
              : status
                ? "text-[#34d399]"
                : "text-[var(--term-dim)]"
          }`}
        >
          {status || `to: ${profile.email}`}
        </span>
      </div>
    </form>
  );
}
