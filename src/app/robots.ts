import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

/**
 * Account, checkout and utility screens have no standalone search value, so
 * they stay out of the index while every public catalogue route is allowed.
 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/account",
        "/cart",
        "/checkout",
        "/login",
        "/signup",
        "/forgot-password",
        "/reset-password",
        "/verify-email",
        "/wishlist",
        "/orders",
        "/order-success",
        "/search",
        "/track-order",
      ],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
