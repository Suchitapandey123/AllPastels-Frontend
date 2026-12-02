"use client";

import { useState } from "react";

const CHANNELS = [
  {
    title: "Customer care",
    detail: "Orders, returns and anything after you buy.",
    value: "care@allpastels.com",
  },
  {
    title: "Wholesale",
    detail: "Retail partnerships and bulk enquiries.",
    value: "partners@allpastels.com",
  },
] as const;

export function ContactChannels() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(email);
    window.setTimeout(() => setCopied((c) => (c === email ? null : c)), 1800);
  };

  return (
    <div className="rounded-lg border border-line bg-floral p-6 sm:p-8">
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink/40">
        Email us
      </p>
      <ul className="mt-4 divide-y divide-line">
        {CHANNELS.map((channel) => (
          <li key={channel.title} className="py-5 first:pt-0 last:pb-0">
            <h2 className="font-display text-[1.2rem] leading-snug text-ink">
              {channel.title}
            </h2>
            <p className="mt-1 text-[0.88rem] leading-relaxed text-ink/55">
              {channel.detail}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${channel.value}`}
                className="text-[0.88rem] font-medium text-ink underline decoration-burnt/50 underline-offset-4 transition-colors hover:text-burnt"
              >
                {channel.value}
              </a>
              <button
                type="button"
                onClick={() => copy(channel.value)}
                aria-live="polite"
                className="rounded-full border border-line px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink/55 transition-colors duration-300 hover:border-ink/40 hover:text-ink"
              >
                {copied === channel.value ? "Copied" : "Copy"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center gap-2.5 border-t border-line pt-5">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-burnt" />
        <p className="text-[0.8rem] text-ink/55">
          Replies within one working day, Mon–Sat.
        </p>
      </div>
    </div>
  );
}

export function ConciergeNote() {
  return (
    <div className="rounded-lg border border-line bg-floral p-6 sm:p-8">
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink/40">
        Visit the studio
      </p>
      <p className="font-display mt-3 text-[1.35rem] leading-snug text-ink">
        14 Rose Lane, C-Scheme, Jaipur
      </p>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-ink/60">
        Walk-ins welcome till 5pm. Tell us what you&rsquo;re wearing it for —
        we&rsquo;ll tell you what will drape right.
      </p>
      <p className="mt-5 text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink/45">
        A real person reads every message
      </p>
    </div>
  );
}
