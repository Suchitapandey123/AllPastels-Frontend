import Link from "next/link";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/Section";
import { collections } from "@/data/collections";
import { slotUrl } from "@/lib/images";

/**
 * FeaturedCollection — the editorial split.
 *
 * One side carries a drifting photograph, the other the words. Set on a
 * warm sand band so the ivory sections either side frame it. The image
 * column reverses on mobile so the photograph leads on a phone.
 */

export function FeaturedCollection() {
  const collection = collections[0];

  return (
    <Section space="default" tone="sand" className="relative overflow-hidden">
      <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Image */}
        <Reveal variant="clip" duration={1200} className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative overflow-hidden rounded-[var(--radius-media)] ring-1 ring-line/70">
            <ParallaxImage
              src={slotUrl(collection.imageSlot, { width: 1200, aspect: "square" })}
              alt={`${collection.title} — the AllPastels seasonal collection`}
              aspect="square"
              strength={24}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="rounded-[var(--radius-media)]"
            />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6">
          <Reveal variant="left" distance={32} className="w-full">
            <div className="mb-6 flex w-full items-center justify-between gap-4">
              <p className="ap-eyebrow flex items-center gap-3 text-body">
                <span aria-hidden="true" className="h-px w-8 bg-sage-300/50" />
                Featured collection
              </p>
              <p className="ap-eyebrow hidden text-body sm:block">
                AW &rsquo;25 &middot; {collection.productSlugs.length} pieces
              </p>
            </div>
          </Reveal>

          <Reveal variant="left" distance={32} delay={110}>
            <h2 className="text-[clamp(2.25rem,4.8vw,3.5rem)] leading-[0.98] tracking-[-0.03em] text-ink">
              The new <span className="italic text-rose-300">edit</span>
            </h2>
          </Reveal>

          <Reveal variant="left" distance={32} delay={220}>
            <p className="mt-6 max-w-md font-display text-xl leading-snug text-ink sm:text-2xl">
              {collection.tagline}
            </p>
          </Reveal>

          <Reveal variant="left" distance={32} delay={320}>
            <p className="ap-body mt-4 max-w-md text-body">{collection.description}</p>
          </Reveal>

          <Reveal variant="up" delay={420} className="mt-9">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={collection.href} variant="primary" size="lg" withArrow>
                Explore collection
              </Button>
              <Link
                href="/collections"
                className="ap-eyebrow inline-flex items-center gap-2 text-body transition-colors duration-300 hover:text-sage-300"
              >
                All collections
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
