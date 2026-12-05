import type { Metadata } from "next";
import Image from "next/image";
import { SignUpForm } from "@/components/auth/SignUpForm";
import { slotUrl } from "@/lib/images";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Join AllPastels — save what you love, track every order and get first look at small-run releases.",
  robots: { index: false, follow: true },
};

export default function SignUpPage() {
  return (
    <section className="grid bg-ivory lg:grid-cols-2">
      {/* Left: Full-bleed editorial portrait */}
      <div className="relative flex min-h-[460px] flex-col justify-end overflow-hidden bg-charcoal-200 lg:min-h-[calc(100vh-9rem)]">
        <Image
          src={slotUrl("signupEditorial", { width: 1400, aspect: "editorial" })}
          alt="AllPastels small-run collection in soft natural light"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/10"
        />

        <div className="ap-anim-rise relative z-10 p-8 sm:p-12 lg:p-14 xl:p-16">
          <p className="ap-eyebrow text-ivory/80">Join the house</p>
          <h2 className="font-display mt-3 text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.03] tracking-[-0.02em] text-ivory">
            Made less.
            <br />
            <em className="font-light italic text-rose-600">Loved longer.</em>
          </h2>
          <p className="mt-4 max-w-sm text-sm text-ivory/80">
            First look at small-run drops, saved wishlists, and one-step checkout.
          </p>
        </div>
      </div>

      {/* Right: Clean registration panel */}
      <div className="flex items-center bg-ivory px-6 py-14 sm:px-12 lg:px-14 xl:px-20">
        <div className="ap-anim-rise mx-auto w-full max-w-[400px]">
          <p className="ap-eyebrow text-rose-300">New membership</p>
          <h1 className="mt-2.5 text-[clamp(2.15rem,3.5vw,2.85rem)] leading-[1.05] tracking-[-0.025em] text-ink">
            Make yourself <em className="font-light italic text-rose-300">at home.</em>
          </h1>
          <p className="ap-body mt-2.5 text-sm text-body">
            One account for orders, wishlists and every saved address.
          </p>

          <div className="mt-7">
            <SignUpForm />
          </div>
        </div>
      </div>
    </section>
  );
}
