"use client";

import { useCallback, useEffect, useState } from "react";
import { PdpModal } from "@/components/product/PdpModal";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon, StarIcon } from "@/components/ui/icons";
import { useAuth } from "@/components/store/AuthProvider";
import {
  createProductReview,
  deleteProductReview,
  getMyProductReview,
  getProductReviews,
  updateProductReview,
} from "@/api/reviews/reviews.api";
import { pluralize } from "@/lib/utils";
import type { Product } from "@/lib/types";
import type { ApiReview, ReviewInput, ReviewListPayload } from "@/types/review";

const PAGE_SIZE = 6;
type SubmitResult = { ok: true } | { ok: false; error: string };

export function ProductReviews({ product }: { product: Product }) {
  const { session, hydrated } = useAuth();
  const [list, setList] = useState<ReviewListPayload | null>(null);
  const [mine, setMine] = useState<{ owner: string; review: ApiReview | null } | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadPage = useCallback(async (targetPage: number) => {
    const result = await getProductReviews(product.id, targetPage, PAGE_SIZE);
    if (result.ok) { setList(result.data); setError(null); return result.data; }
    setError(result.error);
    return null;
  }, [product.id]);

  const owner = session?.email ?? null;
  const currentReview = owner && mine && mine.owner === owner ? mine.review : null;

  useEffect(() => {
    let active = true;
    void getProductReviews(product.id, page, PAGE_SIZE).then((result) => {
      if (!active) return;
      if (result.ok) { setList(result.data); setError(null); }
      else setError(result.error);
      setLoading(false);
    });
    return () => { active = false; };
  }, [product.id, page]);

  useEffect(() => {
    if (!hydrated || !owner) return;
    let active = true;
    void getMyProductReview(product.id).then((result) => {
      if (active && result.ok) setMine({ owner, review: result.data.review });
    });
    return () => { active = false; };
  }, [hydrated, owner, product.id]);

  const handleSubmit = async (input: ReviewInput): Promise<SubmitResult> => {
    const existing = currentReview;
    const result = existing
      ? await updateProductReview(product.id, existing.id, input)
      : await createProductReview(product.id, input);
    if (!result.ok) return { ok: false, error: result.error };
    setMine({ owner: owner ?? "", review: result.data.review });
    setActionError(null);
    setNotice(existing ? "Your review has been updated." : "Thank you — your review is live.");
    const targetPage = existing ? page : 1;
    if (page !== targetPage) setPage(targetPage);
    else void loadPage(targetPage);
    return { ok: true };
  };

  const handleDelete = async () => {
    const existing = currentReview;
    if (!existing) return;
    setDeleting(true);
    const result = await deleteProductReview(product.id, existing.id);
    setDeleting(false);
    if (!result.ok) { setActionError(result.error); return; }
    setActionError(null);
    setMine(owner ? { owner, review: null } : null);
    setNotice("Your review has been removed.");
    if (page !== 1) setPage(1);
    else void loadPage(1);
  };

  const summary = list ?? {
    average: product.rating,
    total: product.reviewCount,
    breakdown: [],
    recommended: 0,
    reviews: [],
    page: 1,
    limit: PAGE_SIZE,
    pageCount: 1,
  };

  return (
    <div id="reviews">
      {/* Heading — mirrored with "The Details" for a balanced two-column band */}
      <div className="mb-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        <h2 className="font-display text-xl italic text-rose-300">Customer Reviews</h2>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>

      {/* Rating summary */}
      <div className="flex items-center gap-5 border-b border-line pb-6">
        <div className="flex shrink-0 flex-col items-center">
          <span className="font-display text-[3.25rem] leading-none tabular-nums text-ink">
            {summary.total > 0 ? summary.average.toFixed(1) : "\u2014"}
          </span>
          {summary.total > 0 && (
            <span className="ap-eyebrow mt-2 text-[0.55rem] text-body">Out of 5</span>
          )}
        </div>
        <div className="h-14 w-px shrink-0 bg-line" aria-hidden="true" />
        <div className="flex min-w-0 flex-col gap-2">
          <Rating value={summary.average} size="md" />
          <p className="ap-body text-xs leading-relaxed text-body">
            {summary.total > 0
              ? `Based on ${pluralize(summary.total, "review")} from our community`
              : "No reviews yet. Be the first to share how this piece fits."}
          </p>
        </div>
      </div>

      {summary.total > 0 && summary.breakdown.length > 0 && (
        <div className="mt-5 flex flex-col gap-2.5">
          {summary.breakdown.map((row) => (
            <div key={row.stars} className="flex items-center gap-3">
              <span className="ap-eyebrow w-6 shrink-0 tabular-nums text-body">{row.stars}★</span>
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-line" role="img" aria-label={`${row.percent}%`}>
                <span className="block h-full rounded-full bg-rose-300" style={{ width: `${row.percent}%` }} />
              </span>
              <span className="ap-eyebrow w-8 shrink-0 text-right tabular-nums text-body">{row.percent}%</span>
            </div>
          ))}
        </div>
      )}

      {/* Submission / sign-in */}
      {hydrated && (
        <div className="mt-6">
          {signedIn(session) ? (
            <button
              onClick={() => { setNotice(null); setFormOpen(true); }}
              className="group flex w-full items-center justify-center gap-2.5 rounded-[var(--radius-control)] border border-ink/25 px-6 py-3.5 text-[0.65rem] uppercase tracking-[0.22em] text-ink transition-all duration-500 ease-editorial hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              {currentReview ? "Edit your review" : "Write a review"}
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5" />
            </button>
          ) : (
            <a
              href="/login"
              className="group flex w-full items-center justify-center gap-2.5 rounded-[var(--radius-control)] border border-ink/25 px-6 py-3.5 text-[0.65rem] uppercase tracking-[0.22em] text-ink transition-all duration-500 ease-editorial hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              Sign in to write a review
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      )}

      {/* Review list */}
      <div className="mt-7">
        <ReviewList
          reviews={list?.reviews ?? []}
          loading={loading && !list}
          error={!list ? error : null}
          mineId={currentReview?.id ?? null}
          deleting={deleting}
          notice={notice}
          actionError={actionError}
          onRetry={() => { setLoading(true); void loadPage(page).finally(() => setLoading(false)); }}
          onEdit={() => { setNotice(null); setFormOpen(true); }}
          onDelete={handleDelete}
        />
      </div>

      {list && list.pageCount > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-6">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((c) => Math.max(1, c - 1))}>
            Previous
          </Button>
          <p className="ap-eyebrow tabular-nums text-body">Page {list.page} of {list.pageCount}</p>
          <Button variant="outline" size="sm" disabled={page >= list.pageCount} onClick={() => setPage((c) => Math.min(list.pageCount, c + 1))}>
            Next
          </Button>
        </div>
      )}

      {formOpen && (
        <WriteReviewForm
          product={product}
          existing={currentReview}
          onClose={() => setFormOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

function signedIn(session: unknown): boolean {
  return Boolean(session);
}

/* ── Review list ─────────────────────────────────────────────────────────── */

function ReviewList({
  reviews, loading, error, mineId,
  deleting, notice, actionError, onRetry, onEdit, onDelete,
}: {
  reviews: ApiReview[];
  loading: boolean;
  error: string | null;
  mineId: string | null;
  deleting: boolean;
  notice: string | null;
  actionError: string | null;
  onRetry: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  if (loading) {
    return (
      <div aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="border-t border-line py-5 first:border-t-0 first:pt-0">
            <div className="h-3 w-32 bg-surface" />
            <div className="mt-3 h-3 w-full bg-surface" />
            <div className="mt-2 h-3 w-4/5 bg-surface" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="border border-line bg-surface px-6 py-10">
        <h3 className="font-display text-xl text-ink">Reviews couldn&apos;t load</h3>
        <p className="ap-body mt-2 text-sm text-body">{error}</p>
        <Button onClick={onRetry} variant="outline" size="md" className="mt-5">Try again</Button>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="border-t border-line py-10 text-center">
        <div className="flex justify-center gap-1.5" aria-hidden="true">
          {[0,1,2,3,4].map((s) => <StarIcon key={s} filled={false} className="h-5 w-5 text-ink/25" />)}
        </div>
        <p className="mt-4 font-display text-lg text-ink">No reviews yet</p>
        <p className="ap-body mt-1.5 text-sm text-body">Be the first to share how this piece fits and wears.</p>
      </div>
    );
  }

  return (
    <div>
      {notice && (
        <p role="status" className="mb-4 border-l-2 border-rose-300 bg-surface px-4 py-3 text-sm text-body">{notice}</p>
      )}
      {actionError && (
        <p role="alert" className="mb-4 border-l-2 border-rose-300 bg-surface px-4 py-3 text-sm text-body">{actionError}</p>
      )}
      <ul className="flex flex-col">
        {reviews.map((review) => {
          const isMine = review.id === mineId;
          return (
            <li key={review.id} className="border-t border-line py-6 first:border-t-0 first:pt-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Rating value={review.rating} />
                  <h3 className="mt-2 font-display text-base leading-snug text-ink">{review.title}</h3>
                </div>
                <time dateTime={review.date} className="ap-eyebrow shrink-0 pt-0.5 text-[0.6rem] tabular-nums text-body">
                  {new Date(review.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </time>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-body">{review.body}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                <span className="font-medium text-ink">{review.author}</span>
                {review.sizePurchased && <span className="text-body">Size {review.sizePurchased}</span>}
                {review.verifiedPurchase && (
                  <span className="flex items-center gap-1 text-sage-200">
                    <CheckIcon className="h-3 w-3" /> Verified
                  </span>
                )}
                {isMine && <span className="text-rose-300">Your review</span>}
              </div>
              {isMine && (
                <div className="mt-2 flex gap-2">
                  <Button onClick={onEdit} variant="ghost" size="sm">Edit</Button>
                  <Button onClick={onDelete} variant="ghost" size="sm" disabled={deleting} className="text-rose-300 hover:text-rose-300">
                    {deleting ? "Deleting…" : "Delete"}
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Write / edit form ───────────────────────────────────────────────────── */

function emptyInput(existing: ApiReview | null, sizes: string[]): ReviewInput {
  return {
    rating: existing?.rating ?? 5,
    title: existing?.title ?? "",
    body: existing?.body ?? "",
    sizePurchased: existing?.sizePurchased || sizes[0] || "",
  };
}

function WriteReviewForm({ product, existing, onClose, onSubmit }: {
  product: Product;
  existing: ApiReview | null;
  onClose: () => void;
  onSubmit: (input: ReviewInput) => Promise<SubmitResult>;
}) {
  const [values, setValues] = useState<ReviewInput>(() => emptyInput(existing, product.sizes));
  const [errors, setErrors] = useState<Partial<Record<keyof ReviewInput, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (name: keyof ReviewInput, value: string | number) => {
    setValues((c) => ({ ...c, [name]: value }));
    if (errors[name]) setErrors((c) => { const n = { ...c }; delete n[name]; return n; });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found: Partial<Record<keyof ReviewInput, string>> = {};
    if (values.title.trim().length < 3) found.title = "Give your review a short title";
    if (values.body.trim().length < 10) found.body = "Tell us a little more (10+ characters)";
    setErrors(found);
    setServerError(null);
    if (Object.keys(found).length > 0) return;
    setSubmitting(true);
    const result = await onSubmit({ rating: values.rating, title: values.title.trim(), body: values.body.trim(), sizePurchased: values.sizePurchased.trim() });
    setSubmitting(false);
    if (!result.ok) { setServerError(result.error); return; }
    onClose();
  };

  const field = (name: keyof ReviewInput) =>
    `w-full rounded-[var(--radius-control)] border bg-ivory-50 px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none ${errors[name] ? "border-rose-300" : "border-line focus:border-ink"}`;
  const labelCls = "ap-body mb-2 block text-sm text-ink";

  return (
    <PdpModal open onClose={onClose} labelledBy="ap-write-review-title" eyebrow={product.name} title={existing ? "Edit your review" : "Write a review"}>
      <p className="ap-body text-body">
        {existing ? "Update your rating or words." : "Share how it fits and how it wears."}
      </p>
      <form onSubmit={handleSubmit} noValidate className="mt-7">
        <fieldset>
          <legend className={labelCls}>Your rating</legend>
          <div className="flex gap-1.5">
            {[1,2,3,4,5].map((star) => (
              <button key={star} type="button" onClick={() => update("rating", star)} aria-pressed={values.rating === star} aria-label={`${star} star${star > 1 ? "s" : ""}`} className="flex h-11 w-11 items-center justify-center transition-transform hover:scale-110">
                <StarIcon filled={star <= values.rating} className={`h-6 w-6 ${star <= values.rating ? "text-rose-300" : "text-ink/25"}`} />
              </button>
            ))}
          </div>
        </fieldset>
        <div className="mt-5">
          <label htmlFor="ap-review-title" className={labelCls}>Review title</label>
          <input id="ap-review-title" value={values.title} onChange={(e) => update("title", e.target.value)} aria-invalid={errors.title ? true : undefined} maxLength={120} className={field("title")} placeholder="Sums up your experience" />
          {errors.title && <p role="alert" className="mt-2 text-xs text-rose-300">{errors.title}</p>}
        </div>
        <div className="mt-5">
          <label htmlFor="ap-review-size" className={labelCls}>Size you purchased</label>
          <select id="ap-review-size" value={values.sizePurchased} onChange={(e) => update("sizePurchased", e.target.value)} className="w-full border border-line bg-ivory-50 px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none">
            <option value="">Not specified</option>
            {product.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="mt-5">
          <label htmlFor="ap-review-body" className={labelCls}>Your review</label>
          <textarea id="ap-review-body" rows={4} value={values.body} onChange={(e) => update("body", e.target.value)} aria-invalid={errors.body ? true : undefined} maxLength={2000} className={`${field("body")} resize-y`} placeholder="How does it fit? How is the fabric?" />
          {errors.body && <p role="alert" className="mt-2 text-xs text-rose-300">{errors.body}</p>}
        </div>
        {serverError && <p role="alert" className="mt-5 border-l-2 border-rose-300 bg-surface px-4 py-3 text-sm text-body">{serverError}</p>}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button onClick={onClose} variant="ghost" size="md" disabled={submitting}>Cancel</Button>
          <button type="submit" disabled={submitting} className="ap-eyebrow rounded-[var(--radius-control)] bg-primary px-8 py-4 text-on-primary transition-colors duration-500 hover:bg-primary-hover disabled:pointer-events-none disabled:opacity-50">
            {submitting ? "Saving…" : existing ? "Save changes" : "Post review"}
          </button>
        </div>
      </form>
    </PdpModal>
  );
}
