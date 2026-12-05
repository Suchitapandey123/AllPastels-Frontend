import { CategoryListing } from "@/components/shop/CategoryListing";
import { categories } from "@/data/categories";
import { loadProducts, queryProducts } from "@/lib/catalog";
import { buildFilterState } from "@/lib/search-params";
import type { CategoryId } from "@/lib/types";

/**
 * Shared implementation for /women, /men, /kids and the accessories view.
 *
 * Each of those pages differs only by its category, so they all call this
 * factory. The category is forced in the filter state, which means a
 * visitor cannot widen a category page into the whole catalogue by editing
 * the URL — but they can still filter by mood, collection and price.
 */
export function createCategoryPage(category: CategoryId) {
  return async function CategoryPage({
    searchParams,
  }: {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
  }) {
    const params = await searchParams;
    const result = await loadProducts();
    if (!result.ok) {
      return (
        <div className="mx-auto max-w-xl px-6 py-24 text-center">
          <p className="text-lg text-body">{result.error}</p>
          <a href="" className="mt-6 inline-block text-rose-300 underline">Try again</a>
        </div>
      );
    }

    const products = queryProducts(
      result.products,
      // `categories` is overridden rather than merged, so the page always
      // shows its own category and only its own.
      buildFilterState(params, { categories: [category] }),
    );

    const copy = CATEGORY_COPY[category];
    const imageSlot =
      categories.find((entry) => entry.id === category)?.imageSlot ??
      "categoryWomen";
    const basePath = `/${category}`;
    const activeSearch =
      (Array.isArray(params.q) ? params.q[0] : params.q) ?? undefined;
    const activeSort =
      (Array.isArray(params.sort) ? params.sort[0] : params.sort) ?? undefined;

    return (
      <CategoryListing
        title={copy.title}
        collectionTitle={copy.collectionTitle}
        heroEyebrow={copy.heroEyebrow}
        heroSubtitle={copy.heroSubtitle}
        imageSlot={imageSlot}
        products={products}
        basePath={basePath}
        activeSearch={activeSearch}
        activeSort={activeSort}
        emptyMessage={`No ${copy.title.toLowerCase()} pieces match those filters. Try widening your selection.`}
      />
    );
  };
}

const CATEGORY_COPY: Record<
  CategoryId,
  {
    title: string;
    collectionTitle: string;
    heroEyebrow: string;
    heroSubtitle: string;
  }
> = {
  women: {
    title: "Women",
    collectionTitle: "Women's collection",
    heroEyebrow: "AllPastels / The Women's Department",
    heroSubtitle: "Everyday pieces. Better by design.",
  },
  men: {
    title: "Men",
    collectionTitle: "Men's collection",
    heroEyebrow: "AllPastels / The Men's Department",
    heroSubtitle: "Everyday pieces. Better by design.",
  },
  kids: {
    title: "Kids",
    collectionTitle: "Kids' collection",
    heroEyebrow: "AllPastels / Kids",
    heroSubtitle: "Play-ready pieces. Better by design.",
  },
  accessories: {
    title: "Accessories",
    collectionTitle: "The accessories edit",
    heroEyebrow: "AllPastels / Accessories",
    heroSubtitle: "The details that finish the look.",
  },
};
