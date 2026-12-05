"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { SORT_OPTIONS, type SortKey } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/**
 * ProductSort — a custom listbox that rewrites the `sort` query param.
 *
 * Built as a real listbox rather than a styled `<select>` so the trigger can
 * match the rest of the hairline interface. Keyboard support covers the
 * expected patterns: arrows move the highlight, Home/End jump, Enter or Space
 * selects, Escape closes and returns focus to the trigger.
 */

export function ProductSort({
  className,
  variant = "default",
}: {
  className?: string;
  /** `inline` drops the boxed border for the editorial category toolbar. */
  variant?: "default" | "inline";
}) {
  const inline = variant === "inline";
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = (searchParams.get("sort") as SortKey | null) ?? "featured";
  const currentIndex = Math.max(
    0,
    SORT_OPTIONS.findIndex((option) => option.value === current),
  );
  const currentLabel = SORT_OPTIONS[currentIndex]?.label ?? "Featured";

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(currentIndex);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = useId();

  const openList = () => {
    setActiveIndex(currentIndex);
    setOpen(true);
  };

  // Keep keyboard focus on the highlighted option as it moves.
  useEffect(() => {
    if (!open) return;
    optionRefs.current[activeIndex]?.focus();
  }, [open, activeIndex]);

  // A click anywhere outside the control dismisses it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const select = (value: SortKey) => {
    setOpen(false);
    triggerRef.current?.focus();
    if (value === current) return;

    const params = new URLSearchParams(searchParams.toString());
    if (value === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }
    const query = params.toString();
    router.replace(query ? `?${query}` : "?", { scroll: false });
  };

  const move = (delta: number) => {
    const next =
      (activeIndex + delta + SORT_OPTIONS.length) % SORT_OPTIONS.length;
    setActiveIndex(next);
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      openList();
    }
  };

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        move(-1);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(SORT_OPTIONS.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        select(SORT_OPTIONS[activeIndex].value);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        id={`${listboxId}-label`}
        className={
          inline
            ? "ap-eyebrow shrink-0 text-body"
            : "ap-eyebrow hidden shrink-0 text-body sm:inline"
        }
      >
        {inline ? "Sort by" : "Sort"}
      </span>

      <div ref={containerRef} className="relative">
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${listboxId}-label ${listboxId}-value`}
          onClick={() => {
            if (open) setOpen(false);
            else openList();
          }}
          onKeyDown={onTriggerKeyDown}
          className={cn(
            "ap-eyebrow flex cursor-pointer items-center justify-between gap-2 text-ink outline-none transition-colors",
            inline
              ? "border-b border-transparent py-2 hover:border-line focus-visible:border-rose-300"
              : "min-w-[8.5rem] gap-3 rounded-[var(--radius-control)] border border-line bg-transparent px-3 py-2 hover:border-rose-300/60 focus-visible:border-rose-300 sm:min-w-[9.5rem]",
          )}
        >
          <span id={`${listboxId}-value`}>{currentLabel}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            className={cn(
              "h-3.5 w-3.5 shrink-0 text-body transition-transform duration-300",
              open && "rotate-180",
            )}
          >
            <path d="M5 8l5 5 5-5" />
          </svg>
        </button>

        {open && (
          <ul
            role="listbox"
            aria-labelledby={`${listboxId}-label`}
            onKeyDown={onListKeyDown}
            className="absolute right-0 z-30 mt-2 w-56 rounded-[var(--radius-control)] border border-line bg-ivory p-1 shadow-lg"
          >
            {SORT_OPTIONS.map((option, index) => {
              const selected = option.value === current;

              return (
                <li key={option.value} role="none">
                  <button
                    ref={(node) => {
                      optionRefs.current[index] = node;
                    }}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    tabIndex={-1}
                    onClick={() => select(option.value)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      "ap-eyebrow flex w-full items-center justify-between gap-3 rounded-[var(--radius-control)] px-3 py-2.5 text-left transition-colors",
                      index === activeIndex
                        ? "bg-surface text-ink"
                        : "text-body",
                      selected && "text-ink",
                    )}
                  >
                    {option.label}
                    {selected && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        className="h-3 w-3 shrink-0 text-rose-300"
                      >
                        <path d="M2 6.2l2.6 2.6L10 3.2" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
