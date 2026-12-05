import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { Section } from "@/components/ui/Section";
import { ArrowRightIcon } from "@/components/ui/icons";
import { getBestsellers, loadProducts, sortProducts } from "@/lib/catalog";

/**
 * Bestsellers — a ranked, editorial band rather than another product carousel.
 *
 * The copy column stays pinned beside a 2x2 grid, so the section reads like a
 * store editor's shortlist. Ranking numbers are meaningful here: the products
 * are ordered by the catalogue's own bestseller + rating sort.
 */

export async function Bestsellers() {
  const result = await loadProducts();
  // The backend catalogue does not flag bestsellers yet, so fall back to the
  // top-rated pieces instead of rendering an empty shortlist on the homepage.
  const flagged = result.ok ? getBestsellers(result.products) : [];
  const products = result.ok
    ? (flagged.length > 0 ? flagged : sortProducts(result.products, "rating")).slice(0, 4)
    : [];

  return (
    <Section space="default" tone="sand">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <Reveal variant="up">
              <p className="ap-eyebrow flex items-center gap-3 text-rose-300">
                <span aria-hidden="true" className="h-px w-8 bg-rose-300/50" />
                Most loved
              </p>
            </Reveal>

            <Reveal variant="up" delay={100}>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-[0.98] tracking-[-0.03em] text-ink">
                The pieces
                <br />
                <span className="italic text-rose-300">you keep.</span>
              </h2>
            </Reveal>

            <Reveal variant="up" delay={180}>
              <p className="ap-body mt-5 max-w-sm text-body">
                The quiet favourites our customers reach for again and again —
                ranked by what actually gets worn, not what gets advertised.
              </p>
            </Reveal>

            <Reveal variant="up" delay={260}>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button href="/shop?sort=featured" variant="primary" size="md" withArrow>
                  Shop bestsellers
                </Button>
                <Link
                  href="/shop"
                  className="ap-eyebrow inline-flex items-center gap-2 text-ink transition-colors duration-300 hover:text-rose-300"
                >
                  All pieces
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="up" delay={320}>
              <div className="mt-9 flex items-center gap-4 border-t border-line pt-5">
                <span className="font-display text-2xl text-ink">01—04</span>
                <span className="ap-eyebrow text-body">The current shortlist</span>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          {products.length === 0 ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center gap-5 rounded-[var(--radius-media)] border border-line bg-surface px-6 py-16 text-center">
              <p className="max-w-sm text-base text-body">
                Bestsellers are being restocked. Browse the full collection in the
                meantime.
              </p>
              <Button href="/shop" variant="outline" size="sm" withArrow>
                Browse everything
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6">
              {products.map((product, index) => (
                <Reveal
                  key={product.id}
                  variant="up"
                  delay={index * 90}
                  className="flex flex-col"
                >
                  <div className="mb-2 flex items-center justify-between border-t border-line pt-2">
                    <span className="ap-eyebrow text-body">
                      No. {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="ap-eyebrow text-rose-300">
                      {product.reviewCount > 0
                        ? `${product.rating.toFixed(1)} / 5`
                        : product.categoryLabel}
                    </span>
                  </div>
                  <ProductCard
                    product={product}
                    rounded
                    showQuickAdd
                    showRating
                    showColors
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
