import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ArrowRightIcon } from "@/components/ui/icons";
import { PRICE_STEPS } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";

/**
 * ShopByBudget — "Gifting, sorted".
 *
 * The price-first entry point: a handful of budget bands, each a direct link
 * into the filtered catalogue (`/shop?max=…`). Set on a deep espresso panel so
 * the page gets one rich, high-contrast beat between the light editorial
 * sections; the budget cards become warm-white tiles on top of it.
 *
 * The bands come from the catalogue's own `PRICE_STEPS`, so the section can
 * never drift out of sync with what the store actually sells.
 */

export function ShopByBudget() {
  return (
    <Section space="default" tone="surface">
      <div className="relative overflow-hidden rounded-[var(--radius-media)] bg-espresso px-6 py-9 ring-1 ring-warm-white/10 sm:px-10 sm:py-11 lg:px-12 lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal variant="up" className="lg:col-span-5">
            <p className="ap-eyebrow mb-5 flex items-center gap-3 text-blush">
              <span aria-hidden="true" className="h-px w-8 bg-blush/50" />
              Gifting, sorted
            </p>

            <h2 className="text-[clamp(1.9rem,4vw,3rem)] text-warm-white">
              Shop by budget
            </h2>

            <p className="ap-body mt-5 max-w-md text-warm-white/70">
              Presents that land well, whatever the number. Every order arrives gift
              wrapped, at no extra cost.
            </p>

            <div className="mt-8">
              <Button
                href="/collections?collection=gifting-edit"
                variant="light"
                size="md"
                withArrow
              >
                Shop the gifting edit
              </Button>
            </div>
          </Reveal>

          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6 lg:col-start-7">
            {PRICE_STEPS.map((max, index) => (
              <li key={max}>
                <Reveal variant="up" delay={index * 80} className="h-full">
                  <Link
                    href={`/shop?max=${max}`}
                    className="group flex h-full items-center justify-between gap-3 rounded-[var(--radius-control)] bg-warm-white px-4 py-4 ring-1 ring-warm-white/20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-blush sm:px-6 sm:py-6"
                  >
                    <span className="min-w-0">
                      <span className="ap-eyebrow block text-body">Gifts</span>
                      <span className="mt-1 block font-display text-lg text-ink sm:text-2xl">
                        Under {formatPrice(max)}
                      </span>
                    </span>

                    <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-[var(--radius-control)] bg-primary text-on-primary transition-colors duration-500 group-hover:bg-primary-hover sm:grid">
                      <ArrowRightIcon className="h-4 w-4" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
