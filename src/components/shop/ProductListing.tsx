import { Suspense } from "react";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductSort } from "@/components/product/ProductSort";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { pluralize } from "@/lib/utils";
import type { Product } from "@/lib/types";

/**
 * ProductListing — the shared shell behind every listing page.
 *
 * `/shop`, `/women`, `/men`, `/kids`, `/new-arrivals`, `/sale` and every
 * collection all render through this one component. Each route page only
 * decides *which* products it has and what heading to use, so filtering,
 * sorting, empty states and the mobile layout can never drift apart between
 * pages.
 *
 * Results arrive already filtered and sorted from the server component, so
 * the first paint is complete and indexable.
 */

interface ProductListingProps {
  products: Product[];
  eyebrow: string;
  title: string;
  description: string;
  /** Hides the filter sidebar — used on /search where facets make less sense. */
  showFilters?: boolean;
  /** Message shown when the result set is empty. */
  emptyMessage?: string;
  children?: React.ReactNode;
}

export function ProductListing({
  products,
  eyebrow,
  title,
  description,
  showFilters = true,
  emptyMessage,
  children,
}: ProductListingProps) {
  return (
    <>
      {/* Page header */}
      <section className="bg-floral">
        <Container>
          <div className="pb-8 pt-12 sm:pb-10 sm:pt-16">
            <Reveal variant="up">
              <p className="ap-eyebrow flex items-center gap-3 text-ink/45">
                <span aria-hidden="true" className="h-px w-8 bg-burnt/60" />
                {eyebrow}
              </p>

              <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-ink">
                {title}
                <span className="text-burnt">.</span>
              </h1>
              <p className="ap-body mt-4 max-w-2xl text-ink/60">
                {description}
              </p>

              {children}
            </Reveal>
          </div>
        </Container>
        <div aria-hidden="true" className="border-t border-line" />
      </section>

      {/* Results */}
      <Container className="py-8 sm:py-12">
        <div
          className={
            showFilters
              ? "lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14"
              : ""
          }
        >
          {showFilters && (
            <aside className="lg:sticky lg:top-24 lg:self-start">
              {/* Filters and sort read the URL, so they must be inside a
                  Suspense boundary during static generation. */}
              <Suspense fallback={<div className="h-64" />}>
                <ProductFilters resultCount={products.length} />
              </Suspense>
            </aside>
          )}

          <div className={showFilters ? "mt-8 lg:mt-0" : ""}>
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-line/80 pb-4">
              <p className="ap-eyebrow text-ink/45" role="status">
                {pluralize(products.length, "piece")}
              </p>
              <Suspense fallback={<div className="h-8" />}>
                <ProductSort />
              </Suspense>
            </div>

            <ProductGrid
              products={products}
              showQuickAdd
              showRating={false}
              columns={3}
              variant="editorial"
              emptyMessage={emptyMessage}
            />

            {products.length > 0 && (
              <div className="mt-14 flex flex-col items-center gap-4 border-t border-line pt-8 text-center">
                <p className="ap-eyebrow text-ink/40">
                  End of the edit · {pluralize(products.length, "piece")}
                </p>
                <Button href="/shop" variant="ghost" size="sm" withArrow>
                  Browse everything
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
