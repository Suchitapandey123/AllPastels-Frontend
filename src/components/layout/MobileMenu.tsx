"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { navLinks } from "@/data/categories";
import { useCartDrawer } from "@/components/store/CartDrawerProvider";
import { useAuth } from "@/components/store/AuthProvider";
import { useStore } from "@/components/store/StoreProvider";
import { ArrowRightIcon, BagIcon, CloseIcon, HeartIcon, UserIcon } from "@/components/ui/icons";

/**
 * MobileMenu — full-height navigation drawer.
 *
 * Slides in from the left, traps focus while open, and closes on route
 * change. Account and bag sit at the top as quick actions; the shopping
 * categories follow, with help links tucked below so the phone menu stays
 * scannable instead of turning into a wall of text.
 */

const secondaryLinks = [
  { label: "About AllPastels", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faq" },
  { label: "Track Order", href: "/faq#tracking" },
];

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const { wishlist, cartCount } = useStore();
  const { session } = useAuth();
  const { openCart } = useCartDrawer();

  // Move focus into the drawer when it opens, and return it on close.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus?.();
  }, [open]);

  // Keep Tab inside the open drawer.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (element) => element.offsetParent !== null,
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!open) return null;

  const handleCart = () => {
    onClose();
    openCart();
  };

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      {/* Scrim */}
      <button
        type="button"
        className="absolute inset-0 h-full w-full animate-[ap-fade_300ms_ease-out] bg-charcoal-200/50 backdrop-blur-[3px]"
        onClick={onClose}
        aria-label="Close menu"
        tabIndex={-1}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="ap-anim-slide-left absolute inset-y-0 left-0 flex w-[88%] max-w-[390px] flex-col bg-ivory border-r border-line shadow-[0_24px_80px_-40px_rgba(56,45,42,0.35)]"
      >
        {/* Brand + close */}
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Link
            href="/"
            onClick={onClose}
            className="group inline-flex items-baseline"
            aria-label="AllPastels — home"
          >
            <span className="font-display text-[1.35rem] leading-none tracking-[0.12em] text-logo transition-colors group-hover:text-primary-hover">
              ALL
            </span>
            <span className="font-display text-[1.35rem] leading-none tracking-[0.12em] text-primary transition-colors group-hover:text-primary-hover">
              PASTELS
            </span>
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] text-nav transition-colors duration-300 hover:bg-blush/60 active:bg-blush"
            aria-label="Close menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-3 px-5 pt-5">
            <Link
              href={session ? "/account#profile" : "/account"}
              onClick={onClose}
              className="flex items-center gap-2.5 rounded-[var(--radius-control)] border border-line px-3.5 py-3 text-nav transition-colors duration-300 hover:border-ink/20 hover:bg-surface"
            >
              <UserIcon className="h-4 w-4" />
              <span className="ap-eyebrow">{session ? "Profile" : "Sign in"}</span>
            </Link>

            <button
              type="button"
              onClick={handleCart}
              className="flex items-center gap-2.5 rounded-[var(--radius-control)] border border-line px-3.5 py-3 text-nav transition-colors duration-300 hover:border-ink/20 hover:bg-surface"
            >
              <BagIcon className="h-4 w-4" />
              <span className="ap-eyebrow">Bag{cartCount > 0 ? ` (${cartCount})` : ""}</span>
            </button>
          </div>

          {/* Primary navigation */}
          <nav className="px-5 pb-2 pt-6" aria-label="Mobile">
            <p className="ap-eyebrow text-body">Shop</p>
            <ul className="mt-2">
              {navLinks.map((link, index) => (
                <li key={link.href} className="border-b border-line/70">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-3.5"
                  >
                    <span className="font-display text-[1.4rem] leading-tight text-ink transition-colors duration-300 group-hover:text-primary-hover">
                      {link.label}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="ap-eyebrow text-body">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <ArrowRightIcon className="h-4 w-4 -translate-x-1 text-body opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/wishlist"
              onClick={onClose}
              className="mt-4 flex items-center gap-2.5 py-2 text-nav/80 transition-colors duration-300 hover:text-primary-hover"
            >
              <HeartIcon className="h-4 w-4" filled={wishlist.length > 0} />
              <span className="ap-eyebrow">
                Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ""}
              </span>
            </Link>
          </nav>

          {/* Help */}
          <div className="mt-2 border-t border-line bg-surface px-5 py-5">
            <p className="ap-eyebrow text-body">Help</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {secondaryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="ap-body text-sm text-body transition-colors duration-300 hover:text-primary-hover"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="ap-eyebrow text-body">Need a hand?</p>
          <a
            href="mailto:care@allpastels.com"
            className="ap-body mt-1 block text-sm text-sage-300 underline-offset-4 hover:underline"
          >
            care@allpastels.com
          </a>
        </div>
      </div>
    </div>
  );
}
