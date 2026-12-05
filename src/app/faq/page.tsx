import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about AllPastels shipping, returns, sizing, fabric care, gifting and tracking your order.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <Container>
          <div className="py-14 sm:py-20">
            <Reveal variant="up">
              <p className="ap-eyebrow mb-4 flex items-center gap-3 text-rose-300">
                <span aria-hidden="true" className="h-px w-8 bg-rose-300/50" />
                Help
              </p>
              <h1 className="text-[clamp(2.25rem,5vw,4rem)]">
                Frequently asked questions
              </h1>
              <p className="ap-body mt-5 max-w-xl text-body">
                Everything about shipping, returns, sizing and caring for your
                pieces. If your question is not here, we are happy to help.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section space="default" tone="canvas">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-20">
          <div>
            <FaqAccordion />
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-sage-800 p-7">
              <h2 className="text-xl text-ink">Still need help?</h2>
              <p className="ap-body mt-3 text-sm text-body">
                Our team replies to every message within one working day — usually
                much sooner.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button href="/contact" variant="primary" size="sm" withArrow>
                  Contact us
                </Button>
                <a
                  href="mailto:care@allpastels.com"
                  className="ap-eyebrow border border-charcoal-200/30 px-6 py-3 text-center text-ink transition-colors hover:border-charcoal-200"
                >
                  care@allpastels.com
                </a>
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
