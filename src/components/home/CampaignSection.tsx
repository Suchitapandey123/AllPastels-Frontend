import { Reveal } from "@/components/animations/Reveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { slotUrl } from "@/lib/images";

/**
 * CampaignSection — a single, confident promotional moment.
 *
 * Set on a pale dusty-rose wash, the softest of the brand accents. The
 * photograph is small and off to one side so the type carries the section;
 * the whole band reads as one poster rather than a layout.
 */

export function CampaignSection() {
  return (
    <section className="relative overflow-hidden bg-rose-800 py-16 sm:py-20 lg:py-24">
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal variant="up">
              <p className="ap-eyebrow mb-6 flex items-center gap-3 text-rose-300">
                <span aria-hidden="true" className="h-px w-8 bg-rose-300/50" />
                The campaign
              </p>
            </Reveal>

            <Reveal variant="up" delay={120}>
              <h2 className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.03em] text-ink">
                Your style,
                <br />
                <span className="italic text-sage-300">your story.</span>
              </h2>
            </Reveal>

            <Reveal variant="up" delay={240}>
              <p className="ap-body mt-6 max-w-lg text-lg text-body">
                This season is about the pieces that sound like you — worn your way,
                mixed your way, until they are unmistakably yours.
              </p>
            </Reveal>

            <Reveal variant="up" delay={340} className="mt-8">
              <Button href="/collections" variant="primary" size="lg" withArrow>
                Shop the edit
              </Button>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={260} className="lg:col-span-5">
            <ParallaxImage
              src={slotUrl("campaign", { width: 900, aspect: "editorial" })}
              alt="AllPastels seasonal campaign"
              aspect="editorial"
              strength={22}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="rounded-[var(--radius-media)]"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
