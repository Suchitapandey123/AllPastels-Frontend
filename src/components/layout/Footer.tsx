"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SITE, socialLinks } from "@/data/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const footerLink =
  "text-sm text-warm-white/75 underline-offset-4 decoration-blush/60 transition-colors duration-300 hover:text-warm-white hover:underline focus-visible:text-warm-white";

export function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  };

  return (
    <footer className="border-t border-warm-white/10 bg-espresso">
      <Container>
        {/* ── Row 1: Brand (Left) + Links + Newsletter ──────────────── */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
          {/* Left: Brand Name & Voice */}
          <div className="lg:col-span-4 lg:pr-8">
            <Link
              href="/"
              className="inline-block font-display text-2xl uppercase tracking-[0.18em] text-warm-white transition-opacity hover:opacity-80"
            >
              ALL<span className="text-blush">PASTELS</span>
            </Link>
            <p className="ap-body mt-4 max-w-xs text-sm text-warm-white/65">
              Thoughtfully designed pieces for everyday style, occasions and everything in between — made in small runs from natural fabrics.
            </p>
            <div className="mt-6 flex items-center gap-5">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ap-eyebrow text-[10px] text-warm-white/75 transition-colors hover:text-blush"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Middle: Curated Link Columns */}
          <div className="grid grid-cols-3 gap-6 sm:col-span-2 lg:col-span-5">
            <nav aria-label="Shop">
              <p className="ap-eyebrow mb-4 text-[10px] text-blush/80">Shop</p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link href="/new-arrivals" className={footerLink}>
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link href="/women" className={footerLink}>
                    Women
                  </Link>
                </li>
                <li>
                  <Link href="/men" className={footerLink}>
                    Men
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className={footerLink}>
                    Collections
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Client Care">
              <p className="ap-eyebrow mb-4 text-[10px] text-blush/80">Client Care</p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link href="/faq#tracking" className={footerLink}>
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="/faq#shipping" className={footerLink}>
                    Shipping
                  </Link>
                </li>
                <li>
                  <Link href="/faq#returns" className={footerLink}>
                    Returns &amp; Exchange
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className={footerLink}>
                    FAQs
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="The House">
              <p className="ap-eyebrow mb-4 text-[10px] text-blush/80">The House</p>
              <ul className="flex flex-col gap-2.5">
                <li>
                  <Link href="/about" className={footerLink}>
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/about#heritage" className={footerLink}>
                    Craft Heritage
                  </Link>
                </li>
                <li>
                  <Link href="/about#journal" className={footerLink}>
                    Journal
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={footerLink}>
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Right: Newsletter */}
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="ap-eyebrow mb-3 text-[10px] text-blush">Join the list</p>
            <p className="ap-body mb-4 text-xs text-warm-white/65">
              First look at small-run drops, seasonal edits, and private offers.
            </p>
            {status === "done" ? (
              <p className="rounded-[var(--radius-control)] border border-warm-white/20 bg-warm-white/10 px-4 py-3 text-sm text-warm-white">
                Thank you — you&apos;re on the list!
              </p>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex overflow-hidden rounded-[var(--radius-control)] border border-warm-white/20 bg-warm-white/5 transition-colors focus-within:border-blush">
                  <label htmlFor="footer-nl" className="sr-only">
                    Email for offers
                  </label>
                  <input
                    id="footer-nl"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-sm text-warm-white outline-none placeholder:text-warm-white/45"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-blush px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-warm-white"
                  >
                    Join
                  </button>
                </div>
                {status === "error" && (
                  <p role="alert" className="mt-1.5 text-xs text-blush">
                    Enter a valid email.
                  </p>
                )}
                <label className="mt-3 flex cursor-pointer items-start gap-2 text-[11px] leading-relaxed text-warm-white/65">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 shrink-0 accent-blush"
                  />
                  <span>
                    I agree to the{" "}
                    <Link href="/faq#terms" className="underline underline-offset-2 hover:text-blush">
                      Terms &amp; Privacy Policy
                    </Link>{" "}
                    and consent to updates.
                  </span>
                </label>
              </form>
            )}
          </div>
        </div>

        {/* ── Row 2: Payment + Trade info + Legal ──────────────── */}
        <div className="border-t border-warm-white/15 py-6">
          <div className="flex flex-col items-center gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Payment icons */}
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-11 items-center justify-center rounded-[var(--radius-badge)] border border-warm-white/15 bg-warm-white px-1.5">
                <svg viewBox="0 0 38 24" className="h-4 w-auto" aria-label="Visa">
                  <rect width="38" height="24" rx="3" fill="white" />
                  <path
                    d="M15.6 7.2l-2.4 9.6h-2.1l2.4-9.6h2.1zm8.9 6.2l1.1-3.1.6 3.1h-1.7zm2.4 3.4h2l-1.7-9.6h-1.8c-.4 0-.8.2-1 .6l-3.4 9h2.1l.4-1.2h2.6l.3 1.2zm-5.2-3.1c0-2.1-2.9-2.2-2.9-3.1 0-.3.3-.6.9-.6.5 0 1 .1 1.4.3l.3-1.5c-.4-.2-1-.3-1.7-.3-1.8 0-3 1-3 2.3 0 1 .9 1.6 1.6 1.9.7.4.9.6.9.9 0 .5-.5.7-1 .7-.8 0-1.5-.2-2-.5l-.3 1.5c.5.2 1.3.4 2.1.4 2 .1 3.2-.9 3.2-2.3l-.5.3zm-8.5-6.5l-3.2 9.6H8l-1.6-7.7c-.1-.4-.2-.5-.5-.7-.5-.3-1.4-.5-2.1-.7l.1-.5h3.4c.4 0 .8.3.9.8l.8 4.4 2.1-5.2h2.1z"
                    fill="#1A1F71"
                  />
                </svg>
              </span>
              <span className="flex h-7 w-11 items-center justify-center rounded-[var(--radius-badge)] border border-warm-white/15 bg-warm-white px-1.5">
                <svg viewBox="0 0 38 24" className="h-4 w-auto" aria-label="Mastercard">
                  <rect width="38" height="24" rx="3" fill="white" />
                  <circle cx="15" cy="12" r="7" fill="#EB001B" />
                  <circle cx="23" cy="12" r="7" fill="#F79E1B" />
                  <path d="M19 6.8a7 7 0 0 1 0 10.4A7 7 0 0 1 19 6.8z" fill="#FF5F00" />
                </svg>
              </span>
              <span className="flex h-7 items-center justify-center rounded-[var(--radius-badge)] border border-warm-white/15 bg-warm-white px-2.5">
                <span className="text-[10px] font-bold tracking-wide text-[#097939]">UPI</span>
              </span>
              <span className="flex h-7 items-center justify-center rounded-[var(--radius-badge)] border border-warm-white/15 bg-warm-white px-2">
                <span className="text-[9px] font-medium uppercase leading-none tracking-wide text-ink">
                  COD
                </span>
              </span>
            </div>

            {/* Trade info */}
            <div className="text-center text-xs leading-relaxed text-warm-white/65">
              <p>
                {SITE.name.toUpperCase()} ATELIER &nbsp;·&nbsp; GSTIN: 07DFPB5512I1ZL &nbsp;·&nbsp; New Delhi
              </p>
              <p>
                <a href="mailto:support@allpastels.com" className="transition-colors hover:text-blush">
                  support@allpastels.com
                </a>
                &nbsp;|&nbsp;
                <a href="tel:+919220927241" className="transition-colors hover:text-blush">
                  +91 9220927241
                </a>
              </p>
            </div>

            {/* Copyright + legal */}
            <div className="flex items-center gap-4 text-xs text-warm-white/65">
              <span>© {year} {SITE.name}</span>
              <Link href="/faq#privacy" className="transition-colors hover:text-blush">
                Privacy
              </Link>
              <Link href="/faq#terms" className="transition-colors hover:text-blush">
                Terms
              </Link>
              <Link href="/faq#cookies" className="transition-colors hover:text-blush">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
