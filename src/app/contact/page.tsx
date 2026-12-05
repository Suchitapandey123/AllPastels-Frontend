import { ContactForm } from "@/components/contact/ContactForm";
import {
  ConciergeNote,
  ContactChannels,
} from "@/components/contact/ContactChannels";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the AllPastels team about orders, sizing, returns or anything else. We reply within one working day.",
  path: "/contact",
});

const QUICK = [
  {
    q: "Where is my order?",
    a: "Live tracking sits on the FAQ page — all you need is your order id.",
    href: "/faq#tracking",
  },
  {
    q: "How do returns work?",
    a: "15 days, doorstep pickup, refund to source in 3–5 days.",
    href: "/faq#returns",
  },
  {
    q: "What size should I pick?",
    a: "Tell us your usual size and the piece — we reply with a real recommendation.",
    href: "/faq#shipping",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero — quiet cream, one soft aura, details as a plain list. */}
      <section className="relative overflow-hidden bg-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-rose-700/40 blur-3xl"
        />
        <Container width="wide" className="relative pb-12 pt-12 sm:pb-16 sm:pt-16">
          <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_0.9fr]">
            <div>
              <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-rose-300">
                <span aria-hidden="true" className="h-px w-10 bg-rose-300/60" />
                Contact
              </p>
              <h1 className="font-display mt-5 max-w-[16ch] text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-ink">
                Write to us
                <br />
                <em className="font-light text-rose-300">
                  like you&rsquo;d write a friend.
                </em>
              </h1>
              <p className="mt-5 max-w-[50ch] text-[0.98rem] leading-relaxed text-body">
                Sizing doubts, an order question, a gift you need by Friday —
                tell us in your own words. A person at the Jaipur studio reads
                every note and answers it.
              </p>
            </div>

            <dl className="grid max-w-sm gap-4 border-t border-line pt-5 lg:justify-self-end lg:w-full">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-body">
                  Studio
                </dt>
                <dd className="text-right text-[0.88rem] text-ink">
                  Mon–Sat · 10am–6pm IST
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-body">
                  Email
                </dt>
                <dd className="text-right text-[0.88rem] text-ink">
                  care@allpastels.com
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-body">
                  Visit
                </dt>
                <dd className="text-right text-[0.88rem] text-ink">
                  14 Rose Lane, C-Scheme, Jaipur
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Main — letter on the left, details on the right */}
      <section className="bg-surface">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal variant="up" className="lg:col-span-7">
              <ContactForm />
            </Reveal>
            <div className="flex flex-col gap-6 lg:col-span-5 lg:sticky lg:top-28">
              <Reveal variant="up" delay={120}>
                <ContactChannels />
              </Reveal>
              <Reveal variant="up" delay={200}>
                <ConciergeNote />
              </Reveal>
            </div>
          </div>

          {/* Quick answers — plain ledger rows, not cards */}
          <Reveal variant="up" className="mt-14 sm:mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-8">
              <h2 className="font-display text-[1.7rem] leading-none text-ink">
                Quicker than writing?
              </h2>
              <a
                href="/faq"
                className="text-[0.88rem] font-medium text-ink underline decoration-rose-300 decoration-2 underline-offset-[6px] transition-colors hover:text-rose-300"
              >
                Browse all FAQs
              </a>
            </div>
            <ul className="mt-2 divide-y divide-line border-b border-line">
              {QUICK.map((item) => (
                <li key={item.q}>
                  <a
                    href={item.href}
                    className="group grid gap-1 py-5 transition-colors sm:grid-cols-[240px_1fr_auto] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-display text-[1.1rem] text-ink">
                      {item.q}
                    </span>
                    <span className="max-w-[56ch] text-[0.9rem] leading-relaxed text-body">
                      {item.a}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden text-[1.1rem] text-rose-300 transition-transform duration-300 group-hover:translate-x-1 sm:block"
                    >
                      ↳
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
