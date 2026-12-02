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
 * A compact, editorial strip rather than boxy tiles: every card shares the
 * same 4:5 crop, soft 8px corners and a caption that sits beneath the
 * photograph instead of over it. The restraint keeps the section feeling
 * considered (COS/Aesop) while the cream surface, Fraunces titles and coral
 * hover accent stay true to AllPastels.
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
        className="group flex h-full flex-col focus-visible:outline-offset-4"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-ash-800 ring-1 ring-line/70">
          <Image
            src={slotUrl(category.imageSlot, { width: 900, aspect: "editorial" })}
            alt={`Shop ${category.title} at AllPastels`}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />

          {/* Piece count — small and translucent so the photograph stays clear. */}
          <span className="ap-eyebrow absolute left-2.5 top-2.5 rounded-full bg-floral/90 px-2.5 py-1 leading-none text-ink/70 backdrop-blur-sm sm:left-3 sm:top-3">
            {category.productCount} pieces
          </span>
        </div>

        {/* Caption below the image — quiet hierarchy, no pastel panel. */}
        <div className="mt-3.5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[1.0625rem] leading-tight text-ink transition-colors duration-300 group-hover:text-burnt sm:text-lg">
              {category.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-[0.8125rem] leading-snug text-ink/55 sm:line-clamp-2">
              {category.description}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ink/50 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-floral"
          >
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
