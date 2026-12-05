import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";
import { collections } from "@/data/collections";
import { slotUrl } from "@/lib/images";

/**
 * NewInCollage — the merchandising band.
 *
 * A clean, product-focused row of labelled collection tiles — the "New in:
 * the winter closet" idea, restructured for AllPastels. Where the category
 * cards offer four large doors in, these tiles are closer to shop windows:
 * smaller, labelled, and orientated around curated edits rather than
 * departments.
 *
 * Distinct from the occasion mosaic further down the page, which is
 * deliberately asymmetric; this band is an even, calm grid so the two never
 * read as the same treatment twice.
 */

/** The collections surfaced here, in the order they should appear. */
const FEATURED_SLUGS = ["the-new-edit", "warm-weather", "soft-structure", "after-dark"];

export function NewInCollage() {
  const tiles = FEATURED_SLUGS.flatMap((slug) =>
    collections.filter((collection) => collection.slug === slug),
  );

  return (
    <Section space="default" tone="canvas">
      <Reveal variant="up">
        <SectionHeading
          eyebrow="Just landed"
          title="The collections"
          description="Curated edits for the season — each one a small, considered world of its own."
          action={
            <Button href="/collections" variant="outline" size="sm" withArrow>
              View all collections
            </Button>
          }
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
        {tiles.map((collection, index) => (
          <Reveal
            key={collection.slug}
            variant="up"
            delay={index * 90}
            className={index % 2 === 1 ? "lg:mt-12" : undefined}
          >
            <Link
              href={collection.href}
              className="group relative block overflow-hidden rounded-[var(--radius-media)] bg-espresso ring-1 ring-line/70 focus-visible:outline-offset-4"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={slotUrl(collection.imageSlot, { width: 800, aspect: "portrait" })}
                  alt={`${collection.title} — shop the collection`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent" />

                <span className="ap-eyebrow absolute left-4 top-4 rounded-[var(--radius-badge)] bg-warm-white/95 px-2.5 py-1 text-heading backdrop-blur-sm">
                  {index === 0 ? "New · 01" : String(index + 1).padStart(2, "0")}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-xl text-warm-white sm:text-2xl">{collection.title}</h3>

                  <p className="ap-body mt-2 max-w-[26ch] text-xs text-warm-white/75">
                    {collection.tagline}
                  </p>

                  <span className="ap-eyebrow mt-4 inline-flex items-center gap-2 text-blush transition-colors duration-300 group-hover:text-warm-white">
                    Shop the edit
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
