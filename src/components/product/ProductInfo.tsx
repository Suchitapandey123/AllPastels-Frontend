"use client";

import { useId, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/store/StoreProvider";
import { useCartDrawer } from "@/components/store/CartDrawerProvider";
import { DeliveryCheck } from "@/components/product/DeliveryCheck";
import { SizeGuide } from "@/components/product/SizeGuide";
import { WishlistButton } from "@/components/product/WishlistButton";
import { Rating } from "@/components/ui/Rating";
import {
  ArrowRightIcon,
  BagIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  ReturnIcon,
  TruckIcon,
} from "@/components/ui/icons";
import type { Product } from "@/lib/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";

/**
 * ProductInfo — the buy box.
 *
 * Holds the choices a shopper makes (colour, size, quantity), the price and
 * the add-to-bag / buy-now actions. Size is required before adding, because
 * most mistakes in fashion e-commerce are size mistakes.
 *
 * A successful add raises the existing <CartDrawer /> via `useCartDrawer` —
 * the same context the navbar uses. Buy now adds the same line, then routes
 * straight to the existing checkout, so there is still only one cart.
 */

/** Accordions stay within a sane quantity of a single piece. */
const QTY_MAX = 10;

function Accordion({
  label,
  children,
  defaultOpen = false,
}: {
  label: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();

  return (
    <div className="border-b border-line last:border-b-0">
      <button
        id={`${baseId}-btn`}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={`${baseId}-panel`}
        className="group flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="ap-eyebrow text-body transition-colors duration-300 group-hover:text-ink">
          {label}
        </span>
        <PlusIcon
          className={cn(
            "h-4 w-4 shrink-0 text-body transition-transform duration-500 ease-editorial",
            open && "rotate-45",
          )}
        />
      </button>
      {/* Height animates through a 0fr→1fr grid row, so no measurement. */}
      <div
        id={`${baseId}-panel`}
        role="region"
        aria-labelledby={`${baseId}-btn`}
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-editorial",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function ProductInfo({
  product,
}: {
  product: Product;
}) {
  const router = useRouter();
  const { addToCart } = useStore();
  const { openCart } = useCartDrawer();
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [buying, setBuying] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const discount = product.compareAtPrice
    ? discountPercent(product.price, product.compareAtPrice)
    : 0;
  const soldOut = product.stock === 0;
  const qtyMax = soldOut ? 1 : Math.max(1, Math.min(product.stock ?? QTY_MAX, QTY_MAX));
  const lowStock =
    !soldOut && typeof product.stock === "number" && product.stock > 0 && product.stock <= 5;

  const ensureSize = () => {
    if (product.sizes.length > 0 && !size) {
      setError(true);
      return false;
    }
    return true;
  };

  const handleAdd = async () => {
    if (!ensureSize() || adding || buying) return;

    setError(false);
    setAddError(null);
    setAdding(true);
    const result = await addToCart(product.id, size ?? "", qty);
    setAdding(false);

    if (!result.ok) {
      setAddError(result.error);
      return;
    }

    setQty(1);

    // Raise the existing bag panel so the shopper sees the line they just
    // added instead of hunting for the bag icon.
    openCart();
  };

  const handleBuyNow = async () => {
    if (!ensureSize() || buying || adding) return;

    setError(false);
    setAddError(null);
    setBuying(true);
    const result = await addToCart(product.id, size ?? "", qty);

    if (!result.ok) {
      setBuying(false);
      setAddError(result.error);
      return;
    }

    // The line is persisted server-side, so checkout can load the same cart.
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col">
      {/* Category + wishlist */}
      <div className="flex items-start justify-between gap-4">
        <p className="ap-eyebrow text-rose-300">{product.categoryLabel}</p>
        <WishlistButton
          productId={product.id}
          productName={product.name}
          size="md"
          className="-mt-1.5 shrink-0 border border-line bg-ivory hover:border-ink/40 hover:bg-ivory"
        />
      </div>

      {/* Title */}
      <h1 className="ap-balance mt-2.5 font-display text-[clamp(1.9rem,3vw,2.9rem)] leading-[1.04] text-ink">
        {product.name}
      </h1>

      {/* Rating — links to the reviews section further down the page */}
      <a
        href="#reviews"
        className="mt-3 inline-flex w-fit items-center gap-3 transition-opacity hover:opacity-75"
      >
        {product.reviewCount > 0 && (
          <Rating value={product.rating} reviewCount={product.reviewCount} size="md" />
        )}
        <span className="ap-eyebrow normal-case tracking-normal text-rose-300 underline underline-offset-4">
          {product.reviewCount > 0 ? "Read reviews" : "Be the first to review"}
        </span>
      </a>

      {/* Price */}
      <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        <span className="font-display text-[2rem] leading-none tabular-nums text-ink">
          {formatPrice(product.price)}
        </span>
        {product.compareAtPrice && (
          <>
            <span className="text-base tabular-nums text-body line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
            <span className="ap-eyebrow bg-rose-500 px-2.5 py-1 text-[0.625rem] text-on-primary">
              Save {discount}%
            </span>
          </>
        )}
      </div>
      <p className="ap-body mt-2 text-xs text-body">Inclusive of all taxes</p>

      {/* Colours */}
      {product.colors.length > 0 && (
        <fieldset className="mt-4 border-t border-line pt-4">
          <legend className="ap-eyebrow mb-3 text-body">
            Colour <span className="text-ink">· {color}</span>
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {product.colors.map((option) => (
              <button
                key={option.name}
                type="button"
                onClick={() => setColor(option.name)}
                aria-pressed={color === option.name}
                aria-label={option.name}
                title={option.name}
                className={cn(
                  "h-9 w-9 rounded-full ring-offset-[3px] ring-offset-canvas transition-all duration-300",
                  color === option.name
                    ? "ring-2 ring-primary"
                    : "ring-1 ring-line hover:scale-105 hover:ring-primary/40",
                )}
                style={{ backgroundColor: option.hex }}
              />
            ))}
          </div>
        </fieldset>
      )}

      {/* Sizes */}
      <fieldset className={cn("mt-3", product.colors.length === 0 && "border-t border-line pt-4")}>
        <legend className="ap-eyebrow mb-3 flex w-full items-center justify-between gap-4 text-body">
          <span>
            Size
            {size ? (
              <span className="text-ink"> · {size}</span>
            ) : (
              <span aria-hidden="true" className="text-rose-300"> *</span>
            )}
            <span className="sr-only">required</span>
          </span>
          <button
            type="button"
            onClick={() => setSizeGuideOpen(true)}
            className="ap-eyebrow normal-case tracking-normal text-rose-300 underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            Size guide
          </button>
        </legend>

        <div className="grid max-w-md grid-cols-4 gap-2 sm:grid-cols-5">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setSize(option);
                setError(false);
              }}
              aria-pressed={size === option}
              className={cn(
                "flex min-h-10 items-center justify-center rounded-[var(--radius-control)] border px-3 text-[0.8125rem] tracking-wider transition-all duration-300",
                size === option
                  ? "border-primary bg-blush text-ink shadow-[inset_0_0_0_1px_rgba(152,100,95,0.22)]"
                  : "border-line bg-transparent text-heading hover:border-primary/40 hover:bg-blush/35",
                soldOut && "cursor-not-allowed opacity-50 hover:border-line hover:bg-transparent",
              )}
              disabled={soldOut}
            >
              {option}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="ap-body mt-3 text-xs text-rose-300">
            Please select a size to continue.
          </p>
        )}
      </fieldset>

      {/* Quantity */}
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="ap-eyebrow text-body">Qty</span>
          <div
            role="group"
            aria-label="Quantity"
            className="flex h-10 items-center rounded-[var(--radius-control)] border border-line bg-surface transition-colors duration-300 hover:border-ink/40"
          >
            <button
              type="button"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              disabled={qty <= 1 || soldOut}
              aria-label="Decrease quantity"
              className="flex h-full w-10 items-center justify-center rounded-l-[var(--radius-control)] text-body transition-all duration-300 hover:text-sage-300 active:scale-90 disabled:cursor-not-allowed disabled:text-ink/25 disabled:hover:text-ink/25"
            >
              <MinusIcon className="h-4 w-4" />
            </button>
            <span
              aria-live="polite"
              className="w-8 text-center text-sm font-medium tabular-nums text-ink"
            >
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((value) => Math.min(qtyMax, value + 1))}
              disabled={qty >= qtyMax || soldOut}
              aria-label="Increase quantity"
              className="flex h-full w-10 items-center justify-center rounded-r-[var(--radius-control)] text-body transition-all duration-300 hover:text-sage-300 active:scale-90 disabled:cursor-not-allowed disabled:text-ink/25 disabled:hover:text-ink/25"
            >
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {lowStock && (
          <p className="ap-eyebrow text-rose-300">Only {product.stock} left</p>
        )}
      </div>

      {/* Actions */}
      {soldOut && (
        <span className="ap-eyebrow mt-4 inline-flex w-fit items-center bg-rose-500 px-2.5 py-1 text-[0.625rem] text-on-primary">
          Out of stock
        </span>
      )}

      <button
        type="button"
        onClick={handleAdd}
        disabled={soldOut || adding || buying}
        aria-busy={adding}
        className={cn(
          "mt-3 flex h-11 w-full items-center justify-center gap-2.5 px-6 text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 ease-editorial active:scale-[0.99]",
          soldOut
            ? "cursor-not-allowed bg-ink/10 text-body/70"
            : "bg-primary text-on-primary hover:bg-primary-hover hover:shadow-[0_1.25rem_2rem_-1.25rem_rgba(152,100,95,0.45)]",
          (adding || buying) && "cursor-wait opacity-70",
        )}
      >
        {soldOut ? (
          "Out of stock"
        ) : adding ? (
          "Adding to bag…"
        ) : (
          <>
            <BagIcon className="h-4 w-4" />
            Add to bag
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleBuyNow}
        disabled={soldOut || buying || adding}
        aria-busy={buying}
        className={cn(
          "mt-2 flex h-11 w-full items-center justify-center gap-2.5 border px-6 text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-all duration-500 ease-editorial active:scale-[0.99]",
          soldOut
            ? "cursor-not-allowed border-line text-ink/35"
            : "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-on-primary",
          (buying || adding) && "cursor-wait opacity-70",
        )}
      >
        {buying ? (
          "Taking you to checkout…"
        ) : (
          <>
            Buy now
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </>
        )}
      </button>

      {addError && (
        <p role="alert" className="ap-body mt-3 text-xs text-rose-300">
          {addError}
        </p>
      )}

      {/* Service promises */}
      <ul className="mt-3 grid grid-cols-3 gap-2 border-y border-line py-2.5">
        <li className="flex flex-col items-center gap-1 text-center">
          <TruckIcon className="h-5 w-5 text-rose-300" />
          <span className="ap-eyebrow text-[0.6rem] text-body">Free shipping</span>
        </li>
        <li className="flex flex-col items-center gap-1 border-x border-line text-center">
          <ReturnIcon className="h-5 w-5 text-rose-300" />
          <span className="ap-eyebrow text-[0.6rem] text-body">15-day returns</span>
        </li>
        <li className="flex flex-col items-center gap-1 text-center">
          <LockIcon className="h-5 w-5 text-rose-300" />
          <span className="ap-eyebrow text-[0.6rem] text-body">Secure checkout</span>
        </li>
      </ul>

      {/* Shipping & returns accordion */}
      <div className="mt-3 border-t border-line">
        <Accordion label="Shipping & returns">
          <ul className="ap-body flex flex-col gap-3 text-sm text-body">
            <li className="flex items-center gap-3">
              <TruckIcon className="h-4 w-4 shrink-0 text-rose-300" />
              Complimentary shipping on orders over ₹2,999
            </li>
            <li className="flex items-center gap-3">
              <ReturnIcon className="h-4 w-4 shrink-0 text-rose-300" />
              Free 15-day returns, no questions asked
            </li>
          </ul>
        </Accordion>
      </div>

      {/* Delivery + PIN check */}
      <DeliveryCheck product={product} />

      {/* Size guide dialog */}
      <SizeGuide
        product={product}
        selectedSize={size}
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
