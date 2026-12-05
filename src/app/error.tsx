"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/**
 * Application error boundary.
 *
 * Keeps the brand voice in a broken state: plain explanation, two clear exit
 * actions, and a human contact if the retry keeps failing. The technical error
 * is logged, never shown.
 */
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="bg-ivory">
      <Container>
        <div className="flex min-h-[68vh] flex-col items-center justify-center py-24 text-center">
          <p className="ap-eyebrow flex items-center gap-3 text-rose-300">
            <span aria-hidden="true" className="h-px w-8 bg-rose-300/50" />
            Something interrupted
          </p>

          <h1 className="mt-5 max-w-2xl text-[clamp(2rem,5vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-ink">
            This page slipped a stitch.
          </h1>

          <p className="ap-body mt-5 max-w-md text-body">
            We could not load this section. Try again, or continue browsing the
            collection — your bag and account are safe.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button onClick={() => retry()} variant="primary" size="md">
              Try again
            </Button>
            <Button href="/shop" variant="outline" size="md">
              Continue shopping
            </Button>
          </div>

          <p className="ap-body mt-8 text-xs text-body">
            Still stuck?{" "}
            <a
              href="mailto:care@allpastels.com"
              className="text-rose-300 underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              care@allpastels.com
            </a>
          </p>
        </div>
      </Container>
    </div>
  );
}
