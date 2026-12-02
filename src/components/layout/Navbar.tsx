"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/categories";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useCartDrawer } from "@/components/store/CartDrawerProvider";
import { useAuth } from "@/components/store/AuthProvider";
import { useStore } from "@/components/store/StoreProvider";
import { BagIcon, HeartIcon, MenuIcon, UserIcon } from "@/components/ui/icons";
import { initialsOf } from "@/lib/auth";
import { cn } from "@/lib/utils";

/**
 * Navbar — compact three-zone header (brand + navigation / actions).
 *
 * Desktop centres the primary navigation between the brand and the actions.
 * Mobile keeps a hamburger and the brand on the left and only the account
 * and bag actions on the right.
 */

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlist } = useStore();
  const { session } = useAuth();
  const { openCart } = useCartDrawer();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the drawer whenever the route changes. Adjusting state during
  // render (rather than in an effect) avoids a second render pass — this is
  // the pattern React recommends for "reset state when a prop changes".
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  // Add a hairline once the hero has scrolled away.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Escape closes the drawer.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const actionClass =
    "relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-ash-900 active:bg-ash-800";

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-floral/90 backdrop-blur-xl transition-colors duration-500",
          scrolled ? "border-line" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-[60px] w-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8 lg:grid lg:h-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-10">
          {/* Left — menu + brand */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-ash-900 active:bg-ash-800 lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <MenuIcon className="h-5 w-5" />
            </button>

            <Link
              href="/"
              className="group inline-flex shrink-0 items-baseline"
              aria-label="AllPastels — home"
            >
              <span className="font-display text-[1.15rem] leading-none tracking-[0.13em] text-ink transition-colors duration-500 group-hover:text-burnt sm:text-[1.3rem]">
                ALL
              </span>
              <span className="font-display text-[1.15rem] leading-none tracking-[0.13em] text-burnt sm:text-[1.3rem]">
                PASTELS
              </span>
            </Link>
          </div>

          {/* Center — primary navigation, dead-centre on desktop */}
          <nav className="hidden lg:block" aria-label="Primary">
            <ul className="flex items-center justify-center gap-5 xl:gap-7">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "group relative whitespace-nowrap py-2 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300",
                        isActive(link.href) ? "text-burnt" : "text-ink/75 hover:text-ink",
                      )}
                      aria-current={isActive(link.href) ? "page" : undefined}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-burnt transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isActive(link.href)
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
          </nav>

          {/* Right — account, wishlist (desktop), bag */}
          <div className="flex shrink-0 items-center justify-end gap-0.5 sm:gap-1">
            <Link
              href={session ? "/account#profile" : "/account"}
              className={actionClass}
              aria-label={
                session ? `Your profile, signed in as ${session.name}` : "Sign in or create an account"
              }
            >
              {/* Signed in: the monogram replaces the generic icon so the
                  header reflects the session at a glance. */}
              {session ? (
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-t-full rounded-b-md bg-burnt pt-0.5 text-[0.5625rem] font-medium leading-none text-floral-900"
                  aria-hidden="true"
                >
                  {initialsOf(session.name)}
                </span>
              ) : (
                <UserIcon className="h-5 w-5" />
              )}
            </Link>

            <Link
              href="/wishlist"
              className={cn(actionClass, "hidden lg:flex")}
              aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} items` : ""}`}
            >
              <HeartIcon className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-cotton px-1 text-[0.5625rem] font-medium leading-none text-ink">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Opens the bag panel rather than navigating: browsing stays
                uninterrupted. The full bag page is still reachable from the
                panel's "View cart" action. */}
            <button
              type="button"
              onClick={openCart}
              className={actionClass}
              aria-label={`Open bag${cartCount ? `, ${cartCount} items` : ""}`}
              aria-haspopup="dialog"
            >
              <BagIcon className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute right-1 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-burnt px-1 text-[0.5625rem] font-medium leading-none text-floral-900">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
