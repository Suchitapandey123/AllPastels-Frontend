import Image from "next/image";
import { Suspense } from "react";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductSort } from "@/components/product/ProductSort";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SearchIcon } from "@/components/ui/icons";
import { slotUrl, type ImageSlot } from "@/lib/images";
import type { Product } from "@/lib/types";

/**
 * CategoryListing — the shared editorial shell for /women, /men and /kids.
 *
 * A full-bleed image banner carries the collection title once, followed by a
 * quiet search / filter / sort toolbar and a four-up product grid. Every
 * commerce behaviour — URL-driven filters, sorting, wishlist, quick add and
 * product navigation — is reused from the shared listing components so it
 * cannot drift from the rest of the store.
 */

interface CategoryListingProps {
  title: string;
  collectionTitle: string;
  heroEyebrow: string;
  heroSubtitle: string;
  imageSlot: ImageSlot;
  products: Product[];
  basePath: string;
  activeSearch?: string;
  activeSort?: string;
  emptyMessage?: string;
}

export function CategoryListing({
  title,
  collectionTitle,
  heroEyebrow,
  heroSubtitle,
  imageSlot,
  products,
  basePath,
  activeSearch,
  activeSort,
  emptyMessage,
}: CategoryListingProps) {
  const formattedCount = String(products.length).padStart(2, "0");

  return (
    <>
      {/* Full-bleed editorial banner with the collection title */}
      <section className="relative overflow-hidden bg-ash-100">
        <Image
          src={slotUrl(imageSlot, { width: 2000, aspect: "wide" })}
          alt={`${title} at AllPastels`}
          fill
          sizes="100vw"
          preload
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-ash-100/60" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ash-100/75 via-transparent to-ash-100/15"
        />

        <Container className="relative py-12 sm:py-16 lg:py-20">
          <Reveal variant="up">
            <p className="ap-eyebrow text-floral/75">{heroEyebrow}</p>

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
              <div>
                <h1 className="font-display text-[clamp(2.25rem,6vw,4.5rem)] font-medium uppercase leading-[0.95] tracking-[-0.01em] text-floral">
                  {collectionTitle}
                  <span className="text-burnt-600">.</span>
                </h1>
                <p className="ap-body mt-3 max-w-md text-floral/80">{heroSubtitle}</p>
              </div>

              <Button
                href="#products"
                variant="light"
                size="md"
                withArrow
                className="shrink-0 self-start sm:self-auto"
              >
                Shop the edit
              </Button>
            </div>

            <p className="ap-eyebrow mt-10 text-right text-floral/50">
              New season / 01—26
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Quiet toolbar — search, filters, sort */}
      <div className="border-y border-line/80 bg-floral">
        <Container>
          <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <form
              action={basePath}
              method="get"
              role="search"
              className="relative flex-1 sm:flex-none"
            >
              {activeSort ? <input type="hidden" name="sort" value={activeSort} /> : null}
              <SearchIcon className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                name="q"
                defaultValue={activeSearch ?? ""}
                placeholder="Search the edit"
                aria-label="Search this collection"
                className="w-full border-b border-transparent bg-transparent py-2 pl-6 pr-1 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-line sm:w-48"
              />
            </form>

            <div className="flex items-center justify-between gap-5 sm:justify-end">
              <Suspense fallback={<div className="h-8 w-20" />}>
                <ProductFilters mode="drawer" resultCount={products.length} />
              </Suspense>

              <Suspense fallback={<div className="h-8 w-28" />}>
                <ProductSort variant="inline" />
              </Suspense>
            </div>
          </div>
        </Container>
      </div>

      {/* Results */}
      <Container id="products" className="pb-16 pt-4 sm:pt-6">
        <div className="flex items-center justify-between gap-4 border-b border-line/70 pb-4">
          <p className="ap-eyebrow text-ink/45" role="status">
            {formattedCount} Products
          </p>
          <p className="ap-eyebrow hidden text-ink/35 sm:block">
            Designed to be worn on repeat
          </p>
        </div>

        <div className="mt-6">
          <ProductGrid
            products={products}
            showQuickAdd
            showRating={false}
            showCategory={false}
            columns={4}
            variant="editorial"
            rounded
            emptyMessage={emptyMessage}
          />
        </div>
      </Container>
    </>
  );
}
