import Image from "next/image";
import Link from "next/link";
import { QuickAdd } from "@/components/product/QuickAdd";
import { WishlistButton } from "@/components/product/WishlistButton";
import { productImageUrl } from "@/lib/images";
import type { Product } from "@/lib/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";

interface NewArrivalCardProps {
  product: Product;
}

export function NewArrivalCard({ product }: NewArrivalCardProps) {
  const href = `/products/${product.slug}`;
  const discount = product.compareAtPrice
    ? discountPercent(product.price, product.compareAtPrice)
    : 0;
  const badge =
    product.stock === 0
      ? "Sold out"
      : discount > 0
        ? `${discount}% off`
        : (product.badge ?? (product.isNew ? "Just in" : null));

  return (
    <article className="group/card flex flex-col">
      <div className="relative rounded-[var(--radius-media)] bg-surface p-3 ring-1 ring-line/70 transition-colors duration-500 group-hover/card:ring-primary/25">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-control)] bg-blush/30">
          <Link href={href} className="absolute inset-0 z-10" aria-label={product.name} />

          <Image
            src={productImageUrl(product, 0, { width: 700 })}
            alt={product.imageAlt?.trim() || product.name}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.04]"
          />
          <Image
            src={productImageUrl(product, 1, { width: 700 })}
            alt=""
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover opacity-0 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.04] group-hover/card:opacity-100"
          />

          {badge && (
            <span
              className={cn(
                "ap-eyebrow pointer-events-none absolute left-2 top-2 z-10 rounded-[var(--radius-badge)] px-2 py-1",
                discount > 0
                  ? "bg-rose-300 text-ivory-50"
                  : product.stock === 0
                    ? "bg-ink/80 text-on-primary"
                    : "bg-sage-800/95 text-heading",
              )}
            >
              {badge}
            </span>
          )}

          <WishlistButton
            productId={product.id}
            productName={product.name}
            size="sm"
            className="absolute right-2 top-2 z-20 opacity-0 ring-1 ring-ink/5 transition-opacity duration-300 focus-visible:opacity-100 group-hover/card:opacity-100 max-md:opacity-100"
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col pt-3">
        <p className="ap-eyebrow text-rose-300">{product.categoryLabel}</p>

        <div className="mt-1 flex items-start justify-between gap-3">
          <h3 className="min-w-0 flex-1 font-display text-[0.9375rem] leading-snug">
            <Link
              href={href}
              className="line-clamp-2 transition-colors duration-300 hover:text-rose-300"
            >
              {product.name}
            </Link>
          </h3>

          <div className="shrink-0 text-right leading-tight">
            <span className="block text-[0.8125rem] font-medium tabular-nums text-ink">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="mt-0.5 block text-[0.6875rem] tabular-nums text-body line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-line/70 pt-2.5">
          {product.stock === 0 ? (
            <span className="ap-eyebrow text-body">Sold out</span>
          ) : (
            <QuickAdd
              productId={product.id}
              productName={product.name}
              sizes={product.sizes}
              variant="text"
              className="text-[0.65rem]"
            />
          )}

          {product.colors.length > 0 && (
            <ul className="flex items-center gap-1" aria-label="Available colours">
              {product.colors.slice(0, 3).map((color) => (
                <li key={color.name}>
                  <span
                    title={color.name}
                    className="block h-2.5 w-2.5 rounded-full ring-1 ring-line"
                    style={{ backgroundColor: color.hex }}
                  >
                    <span className="sr-only">{color.name}</span>
                  </span>
                </li>
              ))}
              {product.colors.length > 3 && (
                <li className="ap-eyebrow text-body">+{product.colors.length - 3}</li>
              )}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
