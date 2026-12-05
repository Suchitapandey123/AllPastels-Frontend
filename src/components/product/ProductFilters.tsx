"use client";

import { useState, type ReactNode } from "react";
import { CloseIcon } from "@/components/ui/icons";
import { categories, moods } from "@/data/categories";
import { collections } from "@/data/collections";
import { PRICE_BOUNDS, PRICE_STEPS } from "@/lib/catalog";
import { formatPrice, pluralize, cn } from "@/lib/utils";
import { useProductFilters } from "@/components/product/useProductFilters";

/**
 * ProductFilters — faceted filter panel.
 *
 * Renders as a persistent sidebar on desktop and a bottom sheet on mobile,
 * from one shared body so the two can never drift out of sync.
 */

interface ProductFiltersProps {
  className?: string;
  resultCount?: number;
  /**
   * `sidebar` keeps the persistent desktop sidebar + mobile sheet.
   * `drawer` renders only a compact trigger that opens the sheet at every
   * breakpoint — used by the editorial category layout.
   */
  mode?: "sidebar" | "drawer";
}

export function ProductFilters({
  className,
  resultCount,
  mode = "sidebar",
}: ProductFiltersProps) {
  const {
    activeCategories,
    activeMoods,
    activeCollections,
    minPrice,
    maxPrice,
    activeCount,
    toggleParam,
    setSingle,
    clearAll,
  } = useProductFilters();

  const [open, setOpen] = useState(false);
  const isDrawer = mode === "drawer";

  const filters = ({
    compact = false,
    includeCategory = true,
  }: { compact?: boolean; includeCategory?: boolean } = {}) => (
    <div className="flex flex-col">
      {includeCategory && (
        <FilterGroup title="Category" compact={compact}>
          <ul className="flex flex-col gap-2.5">
            {categories.map((category) => (
              <li key={category.id}>
                <CheckFilter
                  checked={activeCategories.includes(category.id)}
                  onChange={() => toggleParam("category", category.id)}
                  label={category.title}
                  count={category.productCount}
                />
              </li>
            ))}
          </ul>
        </FilterGroup>
      )}

      <FilterGroup title="Shop by mood" compact={compact}>
        <ul className="flex flex-wrap gap-2">
          {moods.map((mood) => {
            const active = activeMoods.includes(mood.id);
            return (
              <li key={mood.id}>
                <ChipToggle
                  active={active}
                  onClick={() => toggleParam("mood", mood.id)}
                  label={mood.title}
                />
              </li>
            );
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title="Collection" compact={compact}>
        <ul className="flex flex-col gap-2.5">
          {collections.map((collection) => (
            <li key={collection.slug}>
              <CheckFilter
                checked={activeCollections.includes(collection.slug)}
                onChange={() => toggleParam("collection", collection.slug)}
                label={collection.title}
                count={collection.productSlugs.length}
              />
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Price" compact={compact}>
        <ul className="flex flex-wrap gap-2">
          {PRICE_STEPS.map((step) => {
            const active = maxPrice === String(step);
            return (
              <li key={step}>
                <ChipToggle
                  active={active}
                  onClick={() => setSingle("max", active ? null : String(step))}
                  label={`Under ${formatPrice(step)}`}
                />
              </li>
            );
          })}
          {minPrice && (
            <li>
              <button
                type="button"
                onClick={() => setSingle("min", null)}
                className="ap-eyebrow flex items-center gap-1.5 border border-rose-300 bg-rose-300 px-3 py-1.5 text-ivory transition-colors hover:bg-rose-600 hover:border-rose-600"
              >
                From {formatPrice(Number(minPrice))}
                <CloseIcon className="h-3 w-3" />
              </button>
            </li>
          )}
          {maxPrice && !(PRICE_STEPS as readonly number[]).includes(Number(maxPrice)) && (
            <li>
              <button
                type="button"
                onClick={() => setSingle("max", null)}
                className="ap-eyebrow flex items-center gap-1.5 border border-rose-300 bg-rose-300 px-3 py-1.5 text-ivory transition-colors hover:bg-rose-600 hover:border-rose-600"
              >
                Up to {formatPrice(Number(maxPrice))}
                <CloseIcon className="h-3 w-3" />
              </button>
            </li>
          )}
        </ul>
        <p className="ap-body mt-3 text-xs text-body">
          Prices range from {formatPrice(PRICE_BOUNDS.min)} to {formatPrice(PRICE_BOUNDS.max)}.
        </p>
      </FilterGroup>
    </div>
  );

  const sheet = open ? (
    <div
      className="fixed inset-0 z-[65]"
      role="dialog"
      aria-modal="true"
      aria-label="Filters"
    >
      <button
        type="button"
        className="absolute inset-0 h-full w-full bg-charcoal-200/40 backdrop-blur-sm"
        onClick={() => setOpen(false)}
        aria-label="Close filters"
        tabIndex={-1}
      />
      <div className="ap-anim-rise absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[var(--radius-media)] bg-ivory">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ivory px-5 py-4">
          <h2 className="ap-eyebrow text-ink">Filter</h2>
          <div className="flex items-center gap-4">
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="ap-eyebrow text-sage-300 transition-opacity hover:opacity-70"
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="-mr-2 flex h-11 w-11 items-center justify-center text-ink"
              aria-label="Close filters"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="px-5 py-2">{filters()}</div>

        <div className="sticky bottom-0 border-t border-line bg-ivory px-5 py-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="ap-eyebrow w-full rounded-[var(--radius-control)] bg-primary py-4 text-on-primary transition-colors hover:bg-primary-hover"
          >
            Show {resultCount !== undefined ? pluralize(resultCount, "piece") : "results"}
          </button>
        </div>
      </div>
    </div>
  ) : null;

  if (isDrawer) {
    return (
      <div className={cn("relative", className)}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-haspopup="dialog"
          className="ap-eyebrow flex items-center gap-2 text-body transition-colors hover:text-ink"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            className="h-3.5 w-3.5"
          >
            <path d="M3 5h14M6 10h8M8 15h4" />
          </svg>
          Filter{activeCount > 0 ? ` (${activeCount})` : ""}
        </button>

        {open && (
          <>
            <button
              type="button"
              className="fixed inset-0 z-[60] cursor-default bg-charcoal-200/20 backdrop-blur-[2px]"
              onClick={() => setOpen(false)}
              aria-label="Close filters"
              tabIndex={-1}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              className={cn(
                "ap-anim-pop fixed left-0 right-0 top-24 z-[70] mx-auto w-[calc(100vw-2rem)] max-w-sm rounded-[var(--radius-media)] border border-line bg-ivory",
                "shadow-[0_24px_60px_-24px_rgba(56,45,42,0.3)]",
                "sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[21rem]",
              )}
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <h2 className="ap-eyebrow text-ink">Filter</h2>
                <div className="flex items-center gap-3">
                  {activeCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAll}
                      className="ap-eyebrow text-sage-300 transition-opacity hover:opacity-70"
                    >
                      Clear all
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="-mr-1 flex h-8 w-8 items-center justify-center text-body transition-colors hover:text-ink"
                    aria-label="Close filters"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="max-h-[62vh] overflow-y-auto px-4 py-1">
                {filters({ compact: true, includeCategory: false })}
              </div>

              <div className="border-t border-line p-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="ap-eyebrow w-full bg-primary py-3 text-on-primary transition-colors hover:bg-primary-hover"
                >
                  Show {resultCount !== undefined ? pluralize(resultCount, "piece") : "results"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Desktop — persistent sidebar */}
      <div className="hidden lg:block">
        <div className="mb-6 flex items-baseline justify-between border-b border-line pb-4">
          <h2 className="ap-eyebrow text-ink">Filter</h2>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="ap-eyebrow text-sage-300 transition-opacity hover:opacity-70"
            >
              Clear all
            </button>
          )}
        </div>
        {filters()}
      </div>


      {/* Mobile — trigger that opens a bottom sheet */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="ap-eyebrow flex items-center gap-2 text-ink"
            aria-expanded={open}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.4}
              className="h-4 w-4"
            >
              <path d="M3 5h14M6 10h8M8 15h4" />
            </svg>
            Filter{activeCount > 0 ? ` (${activeCount})` : ""}
          </button>

          {activeCount > 0 && (
            <button type="button" onClick={clearAll} className="ap-eyebrow text-sage-300">
              Clear all
            </button>
          )}
        </div>

        {sheet}
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  children,
  compact = false,
}: {
  title: string;
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "border-t border-line/70 first:border-t-0 first:pt-0 last:pb-0",
        compact ? "py-4" : "py-6",
      )}
    >
      <h3 className={cn("ap-eyebrow flex items-center gap-2 text-body", compact ? "mb-3" : "mb-4")}>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-rose-300/70" />
        {title}
      </h3>
      {children}
    </div>
  );
}

/** Pill-style toggle used for mood and price facets. */
function ChipToggle({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "ap-eyebrow rounded-[5px] border border-primary bg-primary px-3 py-1.5 text-on-primary transition-colors"
          : "ap-eyebrow rounded-[5px] border border-line px-3 py-1.5 text-body transition-colors hover:border-primary hover:text-ink"
      }
    >
      {label}
    </button>
  );
}

function CheckFilter({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-pressed={checked}
      className="group flex w-full items-center gap-3 text-left"
    >
      <span
        aria-hidden="true"
        className={
          checked
            ? "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border border-primary bg-blush text-primary-hover"
            : "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border border-line transition-colors group-hover:border-sage-300"
        }
      >
        {checked && (
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            className="h-3 w-3"
          >
            <path d="M2 6.2l2.6 2.6L10 3.2" />
          </svg>
        )}
      </span>
      <span
        className={
          checked
            ? "flex-1 text-[0.9rem] text-ink transition-colors"
            : "flex-1 text-[0.9rem] text-body transition-colors group-hover:text-ink"
        }
      >
        {label}
      </span>
      {count !== undefined && (
        <span className="ap-eyebrow tabular-nums text-body">{count}</span>
      )}
    </button>
  );
}
