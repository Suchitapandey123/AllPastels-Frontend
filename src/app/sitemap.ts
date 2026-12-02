import type { MetadataRoute } from "next";
import { collections } from "@/data/collections";
import { SITE } from "@/data/site";
import { loadProducts } from "@/lib/catalog";

type SitemapEntry = MetadataRoute.Sitemap[number];

/**
 * Sitemap covering the indexable static routes plus every collection and
 * product. Product entries come from the backend, so a build without API
 * access simply omits them rather than failing the whole sitemap.
 */

const STATIC_ROUTES: SitemapEntry[] = [
  { url: SITE.url, changeFrequency: "weekly", priority: 1 },
  { url: `${SITE.url}/shop`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${SITE.url}/new-arrivals`, changeFrequency: "weekly", priority: 0.9 },
  { url: `${SITE.url}/women`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${SITE.url}/men`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${SITE.url}/kids`, changeFrequency: "weekly", priority: 0.8 },
  { url: `${SITE.url}/sale`, changeFrequency: "weekly", priority: 0.7 },
  { url: `${SITE.url}/collections`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE.url}/about`, changeFrequency: "yearly", priority: 0.5 },
  { url: `${SITE.url}/contact`, changeFrequency: "yearly", priority: 0.5 },
  { url: `${SITE.url}/faq`, changeFrequency: "monthly", priority: 0.5 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const collectionEntries: SitemapEntry[] = collections.map((collection) => ({
    url: `${SITE.url}/collections/${collection.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  let productEntries: SitemapEntry[] = [];
  try {
    const result = await loadProducts();
    if (result.ok) {
      productEntries = result.products.map((product) => ({
        url: `${SITE.url}/products/${product.slug}`,
        lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      }));
    }
  } catch {
    // Keep the static routes even if the product API is unreachable.
  }

  return [...STATIC_ROUTES, ...collectionEntries, ...productEntries];
}
