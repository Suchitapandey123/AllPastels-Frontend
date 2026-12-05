import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { collections } from "@/data/collections";
import { loadProducts, getProductsForCollection } from "@/lib/catalog";
import { slotUrl } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { pluralize } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Collections",
  description:
    "Explore the AllPastels collections — curated edits built around a fabric, a season or an occasion.",
  path: "/collections",
});

/**
 * Collections index.
 *
 * A compact four-up index of collection cards that match the proportions of
 * the product grid — portrait imagery, a quiet meta stack and restrained
 * hover motion — so swapping between a collection and the pieces inside it
 * feels continuous. The collection's story stays in the data and on its own
 * page, while the index stays scannable.
 */
export default async function CollectionsPage() {
  const result = await loadProducts();
  const catalogue = result.ok ? result.products : [];

  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container>
          <div className="py-10 sm:py-12 lg:py-14">
            <Reveal variant="up">
              <p className="ap-eyebrow flex items-center gap-3 text-sage-300">
                <span aria-hidden="true" className="h-px w-8 bg-sage/60" />
                The Collection Edit
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
                <h1 className="text-[clamp(2.25rem,5vw,3.5rem)] text-ink">
                  Explore Collections<span className="text-sage-300">.</span>
                </h1>
                <p className="ap-body max-w-md text-body sm:text-right">
                  Each collection is built around a single idea — a fabric, a
                  season, or the kind of day you are dressing for.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
          {collections.map((collection, index) => {
            const pieceCount = getProductsForCollection(catalogue, collection).length;

            return (
              <Reveal
                key={collection.slug}
                variant="up"
                delay={Math.min(index * 50, 250)}
              >
                <article className="group/card relative flex flex-col">
                  <div className="relative overflow-hidden rounded-[var(--radius-media)] bg-surface">
                    <Link
                      href={collection.href}
                      className="block"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <div className="relative aspect-[3/4] w-full">
                        <Image
                          src={slotUrl(collection.imageSlot, {
                            width: 800,
                            aspect: "portrait",
                          })}
                          alt={`${collection.title} — ${collection.tagline}`}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.04]"
                        />
                      </div>
                    </Link>

                    {pieceCount > 0 && (
                      <span className="ap-eyebrow pointer-events-none absolute left-3 top-3 rounded-[4px] bg-ivory/95 px-2.5 py-1 text-heading">
                        {pluralize(pieceCount, "piece")}
                      </span>
                    )}

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-charcoal-200/60 p-4 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-y-0 group-hover/card:opacity-100">
                      <span className="ap-eyebrow inline-flex items-center gap-2 text-ivory">
                        Shop the edit
                        <ArrowRightIcon className="h-3 w-3" />
                      </span>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col pt-4">
                    <h2 className="min-w-0 font-display text-[1.0625rem] leading-snug">
                      <Link
                        href={collection.href}
                        className="transition-colors duration-300 group-hover/card:text-sage-300"
                      >
                        {collection.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-[0.875rem] leading-relaxed text-body line-clamp-2">
                      {collection.tagline}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal
          variant="up"
          className="mt-16 flex flex-col items-center gap-4 border-t border-line pt-12 text-center sm:mt-20"
        >
          <p className="ap-body max-w-md text-body">
            Not sure where to start? The bestsellers are the pieces our customers
            return to most.
          </p>
          <Button href="/shop?sort=rating" variant="outline" size="md" withArrow>
            Shop bestsellers
          </Button>
        </Reveal>
      </Container>
    </>
  );
}
