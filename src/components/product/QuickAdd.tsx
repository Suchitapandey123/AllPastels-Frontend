"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/components/store/StoreProvider";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * QuickAdd — adds a product to the server cart from a listing card.
 *
 * One-tap add using the first available size, with a brief inline
 * confirmation. The full size selection lives on the product page; this is
 * the "I already know what I want" shortcut.
 */

interface QuickAddProps {
  productId: string;
  productName: string;
  sizes: string[];
  className?: string;
  /** `bar` = full-width dark bar, `text` = quiet inline link. */
  variant?: "default" | "bar" | "text";
}

type QuickAddState = "idle" | "adding" | "added" | "error";

export function QuickAdd({
  productId,
  productName,
  sizes,
  className,
  variant = "default",
}: QuickAddProps) {
  const { addToCart } = useStore();
  const [status, setStatus] = useState<QuickAddState>("idle");
  const [error, setError] = useState<string | null>(null);

  // Reset the confirmation/error so the button is ready for another attempt.
  useEffect(() => {
    if (status !== "added" && status !== "error") return;
    const timer = window.setTimeout(() => {
      setStatus("idle");
      setError(null);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleAdd = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (status === "adding") return;

    setStatus("adding");
    setError(null);
    const result = await addToCart(productId, sizes[0] ?? "", 1);

    if (result.ok) {
      setStatus("added");
      return;
    }

    setStatus("error");
    setError(result.error);
  };

  const label =
    status === "adding"
      ? "Adding…"
      : status === "added"
        ? "Added"
        : status === "error"
          ? "Couldn't add"
          : "Quick add";

  const tone =
    status === "added"
      ? "bg-sage-200 text-ivory-50"
      : status === "error"
        ? "bg-rose-900 text-rose-200"
        : "bg-primary text-on-primary hover:bg-primary-hover hover:shadow-[0_12px_28px_-12px_rgba(152,100,95,0.45)]";

  const isText = variant === "text";

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={status === "adding"}
      aria-live="polite"
      aria-busy={status === "adding"}
      title={error ?? undefined}
      aria-label={
        status === "added"
          ? `${productName} added to bag`
          : status === "error"
            ? `${error ?? `Could not add ${productName} to bag`}`
            : `Add ${productName} to bag`
      }
      className={cn(
        "ap-eyebrow group/qa transition-all duration-500",
        isText
          ? "inline-flex items-center gap-1 text-body hover:text-primary-hover"
          : cn(
              variant === "bar"
                ? "flex w-full items-center justify-between gap-2 px-4 py-3"
                : "flex items-center justify-center gap-2 px-4 py-2.5",
              tone,
            ),
        "disabled:cursor-wait disabled:opacity-70",
        className,
      )}
    >
      {isText ? (
        <>
          {status === "added" ? (
            <>
              <CheckIcon className="h-3 w-3" />
              Added
            </>
          ) : (
            label
          )}
          {status !== "added" && <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 group-hover/qa:-translate-y-0.5 group-hover/qa:translate-x-0.5" />}
        </>
      ) : variant === "bar" ? (
        <>
          <span className="flex items-center gap-2">
            {status === "added" && <CheckIcon className="h-3.5 w-3.5" />}
            {label}
          </span>
          {status !== "added" && <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover/qa:-translate-y-0.5 group-hover/qa:translate-x-0.5" />}
        </>
      ) : status === "added" ? (
        <>
          <CheckIcon className="h-3.5 w-3.5" />
          Added
        </>
      ) : (
        label
      )}
    </button>
  );
}
