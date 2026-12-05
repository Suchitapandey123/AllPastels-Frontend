import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { slotUrl } from "@/lib/images";

/**
 * SignedOutGate — what /account shows without a session.
 *
 * A full-bleed editorial spread: the message occupies the left 45% on a
 * warm cream canvas, while a tall fashion photograph holds the right 55%.
 * The same small uppercase label, oversized serif headline and two routes
 * out (sign in, create account) lead at every width; the membership index
 * sits quietly beneath the copy rather than in a competing card. On phones
 * the image follows the statement, so the actions stay the first read.
 */

const PERKS = [
  {
    title: "Orders & tracking",
    detail: "Order history, dispatch updates and returns, all in one place.",
  },
  {
    title: "Saved addresses",
    detail: "Your details ready for a one-step checkout.",
  },
  {
    title: "Wishlist",
    detail: "The pieces you have kept, alongside everything else.",
  },
];

export function SignedOutGate() {
  return (
    <section className="bg-cream">
      <div className="grid lg:min-h-[calc(100vh-9rem)] lg:grid-cols-[45%_55%]">
        {/* Left: statement + routes out */}
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-14 lg:py-16 xl:px-20">
          <div className="ap-anim-rise mx-auto w-full max-w-xl">
            <p className="ap-eyebrow flex items-center gap-3 text-rose-300">
              <span aria-hidden="true" className="h-px w-6 bg-rose-300/50" />
              AllPastels Members
            </p>

            <h1 className="mt-5 text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.02] tracking-[-0.03em] text-ink">
              Your account,
              <br />
              <em className="font-light italic text-rose-300">waiting for you.</em>
            </h1>

            <p className="ap-body mt-6 max-w-md text-body">
              Orders, addresses and the pieces you have saved — all waiting
              where you left them.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href="/login"
                variant="primary"
                size="lg"
                withArrow
                className="border-rose-300 bg-rose-300 text-ivory-50 hover:border-rose-300 hover:bg-rose-300"
              >
                Sign in
              </Button>
              <Button href="/signup" variant="outline" size="lg" withArrow>
                Create account
              </Button>
            </div>

            <div className="mt-12 border-t border-line pt-6">
              <p className="ap-eyebrow text-body">What membership holds</p>
              <ul className="mt-4">
                {PERKS.map((perk, index) => (
                  <li
                    key={perk.title}
                    className="flex items-baseline gap-5 border-b border-line py-4 last:border-b-0"
                  >
                    <span className="ap-eyebrow shrink-0 text-rose-300/60">
                      0{index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-lg leading-snug text-ink">
                        {perk.title}
                      </p>
                      <p className="ap-body mt-0.5 text-xs text-body">
                        {perk.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: tall editorial fashion image */}
        <div className="relative min-h-[440px] overflow-hidden bg-sage-900 lg:min-h-full">
          <Image
            src={slotUrl("campaign", { width: 1400, aspect: "portrait" })}
            alt="AllPastels campaign — considered pieces styled for everyday"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-center"
          />

          {/* House wordmark — the brand marker on the campaign frame. */}
          <div className="ap-anim-fade absolute left-6 top-6 border border-line bg-cream px-3 py-2.5 sm:left-8 sm:top-8">
            <Image
              src="/allpastels-logo.svg"
              alt="AllPastels"
              width={148}
              height={26}
              className="h-auto w-[148px]"
            />
          </div>

          <div className="ap-anim-rise absolute inset-x-0 bottom-0 bg-ink/75 px-8 py-5 sm:px-10">
            <p className="ap-eyebrow text-ivory/70">AllPastels — Everyday, elevated.</p>
            <p className="font-display mt-1 text-lg text-ivory sm:text-xl">
              Considered pieces, worn your way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
