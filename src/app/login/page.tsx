import type { Metadata } from "next";
import Image from "next/image";
import { SignInForm } from "@/components/auth/SignInForm";
import { slotUrl } from "@/lib/images";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your AllPastels account to see orders, saved addresses and the pieces you have kept for later.",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <section className="grid bg-ivory lg:grid-cols-2">
      {/* Left: Full-bleed editorial portrait */}
      <div className="relative flex min-h-[460px] flex-col justify-end overflow-hidden bg-charcoal-200 lg:min-h-[calc(100vh-9rem)]">
        <Image
          src={slotUrl("loginEditorial", { width: 1400, aspect: "editorial" })}
          alt="AllPastels editorial portrait in warm natural light"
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
          <p className="ap-eyebrow text-ivory/80">The art of everyday</p>
          <h2 className="font-display mt-3 text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.03] tracking-[-0.02em] text-ivory">
            Made for the
            <br />
            moments that
            <br />
            <em className="font-light italic text-rose-600">feel like you.</em>
          </h2>
          <p className="mt-4 text-sm text-ivory/80">
            Considered pieces. Effortless days.
          </p>
        </div>
      </div>

      {/* Right: Clean sign-in panel */}
      <div className="flex items-center bg-ivory px-6 py-14 sm:px-12 lg:px-14 xl:px-20">
        <div className="ap-anim-rise mx-auto w-full max-w-[400px]">
          <p className="ap-eyebrow text-rose-300">Your world, waiting</p>
          <h1 className="mt-2.5 text-[clamp(2.15rem,3.5vw,2.85rem)] leading-[1.05] tracking-[-0.025em] text-ink">
            Welcome <em className="font-light italic text-rose-300">back.</em>
          </h1>
          <p className="ap-body mt-2.5 text-sm text-body">
            Sign in to pick up right where you left off.
          </p>

          <div className="mt-7">
            <SignInForm />
          </div>
        </div>
      </div>
    </section>
  );
}
