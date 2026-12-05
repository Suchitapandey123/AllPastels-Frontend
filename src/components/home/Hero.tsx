import Link from "next/link";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/icons";
import { slotUrl } from "@/lib/images";

/**
 * Hero — the opening spread of the homepage.
 *
 * Art-directed as a magazine cover: an oversized Fraunces headline runs into
 * the photograph on desktop, so type and image share the same composition
 * instead of sitting in separate halves. A warm-white mat keeps the portrait
 * feeling printed, and a single rosewood caption anchors the merchandising.
 *
 * Mobile collapses to a clean editorial stack — words, then image, then the
 * caption sitting over the photograph's lower edge.
 */

export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-ivory"
      aria-labelledby="hero-heading"
    >
      <Container className="relative pt-3 pb-6 sm:pt-4 sm:pb-8 lg:pt-4 lg:pb-10">
        <div className="relative grid items-start gap-8 lg:grid-cols-12 lg:gap-0">
          {/* Copy — sits above the photograph on mobile, beside it on desktop. */}
          <div className="relative z-10 lg:col-span-6 lg:pt-4 lg:pb-4 lg:pr-6 xl:pr-10">
            <Reveal variant="up" delay={100}>
              <p className="ap-eyebrow flex items-center gap-3 text-rose-300">
                <span aria-hidden="true" className="h-px w-8 bg-rose-300/60" />
                The winter wardrobe
              </p>
            </Reveal>

            <Reveal variant="up" delay={160}>
              <h1
                id="hero-heading"
                className="mt-5 text-[clamp(3.25rem,6.2vw,5.75rem)] leading-[0.9] tracking-[-0.04em] text-ink"
              >
                Every day,
                <br />
                <span className="italic text-rose-300">elevated.</span>
              </h1>
            </Reveal>

            <Reveal variant="up" delay={260}>
              <p className="ap-body mt-6 max-w-[32ch] text-body">
                Thoughtfully designed pieces for everyday style, occasions and
                everything in between — made in small runs from natural fabrics.
              </p>
            </Reveal>

            <Reveal variant="up" delay={360}>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
                <Button href="/new-arrivals" variant="primary" size="lg" withArrow>
                  Shop new arrivals
                </Button>
                <Link
                  href="/collections"
                  className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-rose-300 hover:text-rose-300"
                >
                  Explore collections
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Media — the cover photograph, matted in warm white. */}
          <div className="relative lg:col-span-6">
            <Reveal
              variant="clip"
              duration={1200}
              className="lg:ml-auto lg:w-full lg:max-w-[620px]"
            >
              <div className="relative rounded-[var(--radius-media)] bg-surface p-2 ring-1 ring-line/50 sm:p-2.5">
                <ParallaxImage
                  src={slotUrl("hero", { width: 1600, aspect: "landscape" })}
                  alt="A rail of AllPastels pieces photographed in soft natural light"
                  aspect="landscape"
                  strength={12}
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="rounded-[var(--radius-control)]"
                  imageClassName="object-[center_64%]"
                  preload
                />

                {/* Corner note — the only label on the image. */}
                <div className="absolute right-4 top-4 rounded-[var(--radius-control)] border border-warm-white/60 bg-warm-white/90 px-3 py-1.5 backdrop-blur-sm sm:right-5 sm:top-5">
                  <span className="ap-eyebrow text-rose-300">New in</span>
                </div>

                {/* Merchandising caption — warm white on the photograph. */}
                <Link
                  href="/new-arrivals"
                  className="group absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-[var(--radius-control)] bg-warm-white/95 px-3.5 py-3 ring-1 ring-line/50 backdrop-blur-sm transition-colors duration-500 hover:bg-warm-white sm:bottom-5 sm:left-5 sm:gap-4 sm:px-4"
                >
                  <span className="min-w-0">
                    <span className="ap-eyebrow block text-rose-300">
                      The new edit
                    </span>
                    <span className="mt-1 block font-display text-base leading-tight text-ink sm:text-lg">
                      Soft structure, easy layers
                    </span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[var(--radius-control)] bg-rosewood text-warm-white transition-colors duration-500 group-hover:bg-rose-300">
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
