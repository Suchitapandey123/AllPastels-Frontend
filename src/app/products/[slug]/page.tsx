import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductReviews } from "@/components/product/ProductReviews";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { collections } from "@/data/collections";
import { SITE } from "@/data/site";
import { loadProducts, loadProductById, getRelatedProducts } from "@/lib/catalog";
import { productImageUrl } from "@/lib/images";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadProductById(slug);
  if (!result.ok) {
    return { title: "Product not found" };
  }
  const product = result.product;

  // Backend-managed SEO copy wins; without it the page falls back to the
  // catalogue's own name and summary. A custom metaTitle is used verbatim
  // (merchants may include the brand themselves) so the layout's title
  // template is only applied to the generated fallback.
  const metaTitle = product.metaTitle?.trim();
  const description = product.metaDescription?.trim() || product.summary;
  const keywords = product.metaKeywords
    ?.split(/[\n,]+/)
    .map((keyword) => keyword.trim())
    .filter(Boolean);
  const imageAlt = product.imageAlt?.trim() || product.name;
  const socialTitle = metaTitle || `${product.name} | ${SITE.name}`;
  const socialImage = {
    url: productImageUrl(product, 0, { width: 1200 }),
    width: 1200,
    height: 1600,
    alt: imageAlt,
  };

  return {
    title: metaTitle ? { absolute: metaTitle } : product.name,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: `${SITE.url}/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url: `${SITE.url}/products/${product.slug}`,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage],
    },
  };
}

/**
 * Product structured data (schema.org/Product).
 *
 * Emitted so search engines can surface price, availability and rating as
 * rich results, and to keep the listing consistent with the visible page.
 */
function ProductJsonLd({
  name,
  description,
  slug,
  image,
  price,
  rating,
  reviewCount,
  availability,
}: {
  name: string;
  description: string;
  slug: string;
  image: string;
  price: number;
  rating: number;
  reviewCount: number;
  availability: "InStock" | "OutOfStock";
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image,
    brand: { "@type": "Brand", name: SITE.name },
    sku: slug,
    offers: {
      "@type": "Offer",
      url: `${SITE.url}/products/${slug}`,
      priceCurrency: "INR",
      price,
      availability: `https://schema.org/${availability}`,
      seller: { "@type": "Organization", name: SITE.name },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating,
      reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      // Product name/description come from the admin, so escape "<" — a value
      // containing "</script>" would otherwise end this tag early (stored XSS).
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const result = await loadProductById(slug);
  if (!result.ok) notFound();
  const product = result.product;

  const related = getRelatedProducts(
    product,
    await loadProducts().then((r) => (r.ok ? r.products : [])),
    4,
  );

  // The buy box stays transactional; the full description and the curated
  // care bullets live in the "Details" block beneath the gallery.
  const details = product.details.filter((detail) => detail !== product.description);
  const productCollections = product.collections
    .map((slug) => collections.find((collection) => collection.slug === slug))
    .filter((collection): collection is NonNullable<typeof collection> => collection !== undefined);

  const badge =
    product.stock === 0
      ? "Sold out"
      : product.badge ?? (product.isNew ? "Just in" : undefined);

  return (
    <>
      <ProductJsonLd
        name={product.name}
        description={product.description}
        slug={product.slug}
        image={productImageUrl(product, 0, { width: 1200 })}
        price={product.price}
        rating={product.rating}
        reviewCount={product.reviewCount}
        availability={product.stock === 0 ? "OutOfStock" : "InStock"}
      />

      {/* Breadcrumb */}
      <div className="border-b border-line/70 bg-ivory">
        <Container>
          <nav aria-label="Breadcrumb" className="py-3.5">
            <ol className="ap-eyebrow flex flex-wrap items-center gap-2 text-body">
              <li>
                <Link href="/" className="transition-colors hover:text-sage-300">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/${product.category}`}
                  className="transition-colors hover:text-sage-300"
                >
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li
                className="max-w-[16rem] truncate text-body sm:max-w-none"
                aria-current="page"
              >
                {product.name}
              </li>
            </ol>
          </nav>
        </Container>
      </div>

      {/* Gallery + buy box — the photography leads, the buy box holds the
          decisions. */}
      <div className="bg-ivory">
        <Container>
          <div className="grid gap-10 pb-10 pt-8 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] lg:items-start lg:gap-16 lg:pb-14 lg:pt-10">
            <div className="min-w-0">
              <ProductGallery
                photoSet={product.photoSet}
                imageUrls={product.images}
                productName={product.name}
                imageAlt={product.imageAlt}
                badge={badge}
              />
            </div>
            <div className="min-w-0" data-qa="info">
              <ProductInfo product={product} />
            </div>
          </div>
        </Container>
      </div>

      {/* The Details + Customer Reviews — balanced two-column editorial band */}
      <div className="border-t border-line bg-ivory">
        <Container>
          <div className="grid gap-10 py-10 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,0.84fr)] lg:gap-0 lg:divide-x lg:divide-line lg:py-14">
            {/* Left — The Details, beneath the gallery */}
            <section aria-labelledby="product-details-heading" className="min-w-0 lg:pr-14">
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
                <h2 id="product-details-heading" className="font-display text-xl italic text-rose-300">
                  The Details
                </h2>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </div>
              <p className="ap-body text-sm leading-relaxed text-body">{product.description}</p>
              {details.length > 0 && (
                <ul className="mt-5 flex flex-col gap-3">
                  {details.map((detail) => (
                    <li key={detail} className="flex items-start gap-3 text-sm leading-relaxed text-body">
                      <span className="mt-[0.4rem] h-2 w-2 shrink-0 rounded-full bg-rose-300" aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
              {productCollections.length > 0 && (
                <p className="mt-5 text-sm text-body">
                  Part of{" "}
                  {productCollections.map((c, i) => (
                    <span key={c.slug}>
                      {i > 0 && ", "}
                      <Link href={c.href} className="text-rose-300 underline underline-offset-4 transition-opacity hover:opacity-70">{c.title}</Link>
                    </span>
                  ))}
                </p>
              )}
            </section>

            {/* Right — Customer Reviews */}
            <div className="min-w-0 lg:pl-14">
              <ProductReviews product={product} />
            </div>
          </div>
        </Container>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <Section tone="canvas" space="default">
          <SectionHeading
            eyebrow="You may also like"
            title="Pairs well with"
            description="Pieces chosen because they share this piece's fabric, colour or occasion."
            action={
              <Link
                href="/shop"
                className="group ap-eyebrow inline-flex items-center gap-2 text-body transition-colors duration-300 hover:text-sage-300"
              >
                Shop all pieces
                <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <div className="mt-10">
            <ProductGrid
              products={related}
              showQuickAdd
              showRating={false}
              columns={4}
              variant="editorial"
            />
          </div>
        </Section>
      )}
    </>
  );
}
