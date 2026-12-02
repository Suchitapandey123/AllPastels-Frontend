import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { slotUrl } from "@/lib/images";

/**
 * BrandStory — the full-width philosophy statement on Ash Grey.
 *
 * Oversized type that spans nearly the full width, a drifting image band
 * beneath it, and a short body of copy. This is the emotional peak of the
 * page, so the type is allowed to be genuinely large.
 */

const PRINCIPLES = [
  "Small-batch runs",
  "Natural fabrics",
  "Considered design",
  "Made to last",
];

export function BrandStory() {
  return (
    <section className="relative overflow-hidden bg-ash py-16 sm:py-20 lg:py-24">
      <Container className="relative">
        <Reveal variant="up" duration={1100}>
          <div className="mb-8 flex w-full items-center justify-between gap-4">
            <p className="ap-eyebrow flex items-center gap-3 text-ink/60">
              <span aria-hidden="true" className="h-px w-10 bg-burnt/60" />
              Why AllPastels
            </p>
            <p className="ap-eyebrow hidden text-ink/35 sm:block">Small runs &middot; Since day one</p>
          </div>
        </Reveal>

        <Reveal variant="up" delay={120} duration={1200}>
          <h2 className="max-w-6xl text-[clamp(2.25rem,5.6vw,4.75rem)] font-normal leading-[0.95] tracking-[-0.035em] text-ink">
            More than <span className="italic text-burnt">what you wear.</span>
          </h2>
        </Reveal>

        {/* Image band */}
        <Reveal variant="clip" duration={1300} delay={180} className="mt-10 sm:mt-14">
          <div className="relative overflow-hidden rounded-lg shadow-[0_40px_100px_-50px_rgba(41,48,29,0.6)] ring-1 ring-ink/10">
            <ParallaxImage
              src={slotUrl("brandStory", { width: 2000, aspect: "wide" })}
              alt="Inside the AllPastels studio"
              aspect="wide"
              strength={40}
              sizes="100vw"
              overlay="bottom"
              className="rounded-lg"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="ap-eyebrow text-floral/80">Inside the studio</p>
              <p className="mt-1 font-display text-lg text-floral sm:text-xl">Fabric first, always.</p>
            </div>
          </div>
        </Reveal>

        {/* Principles — a quiet, editorial feature strip. */}
        <Reveal variant="up" delay={220} className="mt-10 sm:mt-12">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-ink/10 sm:grid-cols-4">
            {PRINCIPLES.map((principle, index) => (
              <li key={principle} className="bg-ash px-4 py-4 sm:px-5 sm:py-5">
                <span className="ap-eyebrow text-ink/35">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-1.5 text-sm text-ink sm:text-[0.95rem]">{principle}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-8">
          <Reveal variant="up" delay={120} className="lg:col-span-5">
            <p className="border-l-2 border-burnt pl-5 font-display text-[1.5rem] leading-[1.35] text-ink sm:text-[1.75rem]">
              We believe clothing should earn its place in your life — not the other
              way around.
            </p>
          </Reveal>

          <Reveal variant="up" delay={220} className="lg:col-span-5 lg:col-start-8">
            <div className="ap-body space-y-4 text-ink/70">
              <p>
                AllPastels began with a simple frustration: beautiful clothes that
                lasted one season. So we started at the other end — choosing fabrics
                first, building small runs, and designing pieces that get better
                the longer you wear them.
              </p>
              <p>
                We would rather make a hundred things you keep than a thousand you
                replace. That is the whole idea.
              </p>
            </div>

            <div className="mt-8">
              <Button href="/about" variant="primary" size="lg" withArrow>
                Our story
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
