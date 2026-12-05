import { Container } from "@/components/ui/Container";

/**
 * Route-level loading state.
 *
 * Deliberately quiet and branded: a wordmark, a sweeping rosewood hairline
 * and a short line of copy. It reads as a considered pause rather than a
 * generic spinner, and it never blocks the document for longer than the
 * server response itself.
 */
export default function Loading() {
  return (
    <div className="bg-ivory">
      <Container>
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[64vh] flex-col items-center justify-center gap-6 py-24 text-center"
        >
          <span className="font-display text-[1.35rem] uppercase tracking-[0.22em] text-logo">
            ALLPASTELS
          </span>

          <span className="ap-loading-track" aria-hidden="true">
            <span className="ap-loading-bar" />
          </span>

          <p className="ap-eyebrow text-body">Preparing the edit</p>
          <span className="sr-only">Loading content</span>
        </div>
      </Container>
    </div>
  );
}
