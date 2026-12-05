import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/ui/Section";
import { categories } from "@/data/categories";
import { slotUrl } from "@/lib/images";

/**
 * ShopByCategory — four entry points into the catalogue.
 *
 * Full-bleed portrait tiles with a warm espresso scrim, so the photography
 * carries the section and the type sits on the image like a lookbook cover.
 * Each tile keeps the same 4:5 crop and 8px corners; the index and arrow are
 * the only chrome, which keeps the strip editorial rather than boxy.
 */

export function CategorySection() {
  return (
    <Section space="default" tone="surface">
      <SectionHeading
        eyebrow="Browse"
        title="Shop by category"
        description="Four ways in — whichever door suits the day you are having."
        action={
          <Button href="/shop" variant="outline" size="sm" withArrow>
            View all
          </Button>
        }
      />

      <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} index={index} />
        ))}
      </div>
    </Section>
  );
}

function CategoryCard({
  category,
  index,
}: {
  category: (typeof categories)[number];
  index: number;
}) {
  return (
    <Reveal variant="up" delay={index * 80} className="h-full">
      <Link
        href={category.href}
        className="group relative block h-full overflow-hidden rounded-[var(--radius-media)] bg-espresso ring-1 ring-line/70 focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] w-full sm:aspect-[3/4]">
          <Image
            src={slotUrl(category.imageSlot, { width: 900, aspect: "editorial" })}
            alt={`Shop ${category.title} at AllPastels`}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />

          {/* Readability scrim — functional, not decorative. */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/15 to-transparent" />

          <span className="ap-eyebrow absolute left-3 top-3 inline-flex items-center gap-2 rounded-[var(--radius-badge)] bg-warm-white/95 px-2.5 py-1 leading-none text-heading backdrop-blur-sm sm:left-4 sm:top-4">
            {String(index + 1).padStart(2, "0")} · {category.productCount} pieces
          </span>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-5">
            <div className="min-w-0">
              <h3 className="text-[1.3rem] leading-[1.05] text-warm-white transition-colors duration-300 group-hover:text-blush sm:text-[1.6rem]">
                {category.title}
              </h3>
              <p className="ap-body mt-1.5 line-clamp-2 max-w-[24ch] text-xs text-warm-white/75 sm:mt-2">
                {category.description}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-9 w-9 shrink-0 place-items-center rounded-[var(--radius-control)] border border-warm-white/30 bg-warm-white/10 text-warm-white backdrop-blur-sm transition-colors duration-300 group-hover:border-warm-white group-hover:bg-warm-white group-hover:text-ink sm:grid sm:h-10 sm:w-10"
            >
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
