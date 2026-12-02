import type { Metadata } from "next";
import { SITE } from "@/data/site";

/**
 * Builds page-level metadata with a self-referencing canonical and matching
 * Open Graph / Twitter fields.
 *
 * Keeping this in one helper means every indexable page ships a correct
 * canonical URL instead of inheriting the homepage's from the root layout.
 */

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Route path beginning with "/" — e.g. "/collections". */
  path: string;
  /** Bypass the layout's "%s | AllPastels" title template. */
  absoluteTitle?: boolean;
  /** Used when the page should stay out of the index (search, account). */
  noIndex?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const url = `${SITE.url}${path}`;
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE.name,
      title: socialTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
