import Link from "next/link";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { slotUrl } from "@/lib/images";

/**
 * Hero — the opening band of the homepage.
 *
 * A split composition rather than a full-bleed carousel: the words lead on
 * the left, the photograph carries the right. This keeps the brand's
 * editorial voice (AllPastels) while giving the merchandising the page needs —
 * a floating "350+ styles" caption and a round "New in" badge echo the
 * category-first shopping behaviour of modern commerce homepages, without
 * turning the hero into a banner grid.
 *
 * The band stays deliberately quiet — type and photography carry it, with no
 * decorative layers competing for attention. The primary photograph is the
 * LCP element and is preloaded.
 *
 * Service promises (shipping, returns, fabrics) live in the footer rather than
 * here, so the hero stays uncluttered and nothing is stated twice on the page.
 */

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-floral" aria-labelledby="hero-heading">
      <Container className="relative py-8 sm:py-10 lg:py-12">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Copy */}
          <div className="lg:col-span-5">
            <p className="ap-anim-fade ap-eyebrow mb-4 flex items-center gap-3 text-burnt">
              <span aria-hidden="true" className="h-px w-8 bg-burnt/50" />
              Autumn / Winter Edit
            </p>

            <h1
              id="hero-heading"
              className="ap-anim-rise text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-ink"
              style={{ animationDelay: "120ms" }}
            >
              Every day,
              <br />
              <span className="italic text-burnt">elevated.</span>
            </h1>

            <p
              className="ap-anim-rise ap-body mt-5 max-w-[34ch] text-ink/70"
              style={{ animationDelay: "320ms" }}
            >
              Thoughtfully designed pieces for everyday style, occasions and everything in
              between — made in small runs from natural fabrics.
            </p>

            <div
              className="ap-anim-rise mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7"
              style={{ animationDelay: "480ms" }}
            >
              <Button href="/new-arrivals" variant="primary" size="lg" withArrow>
                Shop new
              </Button>
              <Link
                href="/collections"
                className="group inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:text-burnt"
              >
                Explore collections
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Media */}
          <div className="lg:col-span-7">
            <Reveal variant="clip" duration={1200}>
              <div className="relative">
                <ParallaxImage
                  src={slotUrl("hero", { width: 2000, aspect: "wide" })}
                  alt="A rail of AllPastels pieces photographed in soft natural light"
                  aspect="wide"
                  strength={20}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="rounded-lg"
                  preload
                />

                {/* Round badge — nods to the category-first behaviour of modern commerce homepages. */}
                <div className="absolute right-3 top-3 grid h-16 w-16 place-items-center rounded-full bg-burnt text-center leading-tight text-floral-900 shadow-sm sm:right-4 sm:top-4 sm:h-20 sm:w-20">
                  <span className="ap-eyebrow">
                    New
                    <br />
                    in
                  </span>
                </div>

                {/* Floating caption card — the merchandising cue from the hero banner. */}
                <Link
                  href="/new-arrivals"
                  className="group absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-lg bg-floral/95 px-4 py-3 shadow-sm ring-1 ring-ink/5 backdrop-blur-sm transition-colors duration-500 hover:bg-floral sm:bottom-5 sm:left-5 sm:gap-4 sm:px-5 sm:py-3.5"
                >
                  <span className="min-w-0">
                    <span className="ap-eyebrow block text-ink/50">Comfy jogger sets</span>
                    <span className="mt-1 block text-sm text-ink">350+ styles</span>
                  </span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-burnt transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
