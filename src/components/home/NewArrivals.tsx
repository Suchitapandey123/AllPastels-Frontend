import Link from "next/link";
import { NewArrivalCard } from "@/components/home/NewArrivalCard";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { loadProducts, getNewArrivals } from "@/lib/catalog";

/**
 * NewArrivals — a curated row of the freshest pieces.
 *
 * Four compact portrait cards per row on desktop, two on tablet and mobile.
 * Each photograph sits inside a soft matte frame so the product has breathing
 * room, with a quiet wishlist control, hover crossfade and a text quick-add.
 */

export async function NewArrivals() {
  const result = await loadProducts();
  const products = result.ok ? getNewArrivals(result.products).slice(0, 4) : [];
  const total = Math.max(products.length, 1);
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <Section space="default" tone="canvas">
      <Reveal variant="up">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
          <p className="ap-eyebrow flex items-center gap-3 text-body">
            <span aria-hidden="true" className="h-px w-8 bg-rose-300/50" />
            A fresh perspective
          </p>
          <p className="ap-eyebrow text-body">
            {pad(total)} {total === 1 ? "piece" : "pieces"}
          </p>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.05] text-ink">
            New arrivals<span className="text-rose-300">.</span>
          </h2>
          <p className="ap-body mt-4 max-w-xl text-body">
            Considered pieces, made for the everyday extraordinary.
          </p>
        </div>

        <Link
          href="/new-arrivals"
          className="group inline-flex shrink-0 items-center gap-2.5 self-start border-b border-ink/20 pb-1.5 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-sage-300 hover:text-sage-300 sm:self-auto"
        >
          Explore the collection
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-5 rounded-[var(--radius-media)] border border-line bg-surface px-6 py-16 text-center">
          <p className="max-w-sm text-base text-body">
            New pieces are on their way. Check back shortly.
          </p>
          <Button href="/shop" variant="outline" size="sm" withArrow>
            Browse everything
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-10">
          {products.map((product, index) => (
            <Reveal
              key={product.id}
              variant="up"
              delay={index * 80}
              className={products.length === 2 && index === 0 ? "lg:col-start-2" : undefined}
            >
              <NewArrivalCard product={product} />
            </Reveal>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="ap-eyebrow text-body">
            01 / {pad(total)}
          </span>
          <span className="relative h-px w-24 overflow-hidden bg-line sm:w-32">
            <span
              className="absolute inset-y-0 left-0 bg-sage-300"
              style={{ width: `${100 / total}%` }}
            />
          </span>
        </div>
        <span className="ap-eyebrow text-body">The early summer edit</span>
      </div>
    </Section>
  );
}
