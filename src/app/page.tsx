import { Bestsellers } from "@/components/home/Bestsellers";
import { BrandStory } from "@/components/home/BrandStory";
import { CampaignSection } from "@/components/home/CampaignSection";
import { CategorySection } from "@/components/home/CategorySection";
import { DiscoverySection } from "@/components/home/DiscoverySection";
import { EditorialSection } from "@/components/home/EditorialSection";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { Hero } from "@/components/home/Hero";
import { MoodSection } from "@/components/home/MoodSection";
import { NewArrivals } from "@/components/home/NewArrivals";
import { NewInCollage } from "@/components/home/NewInCollage";
import { ShopByBudget } from "@/components/home/ShopByBudget";
import { Testimonials } from "@/components/home/Testimonials";
import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
};

/**
 * Homepage.
 *
 * A merchandising-led composition rather than a catalogue dump. The order is
 * the shopping journey, and it is deliberately careful about rhythm:
 *
 *   open (hero) → orient (categories) → browse products (new arrivals) →
 *   shortlist (bestsellers) → discover by moment (moodboard) →
 *   browse edits (collections) → shop by budget (gifting) →
 *   desire (featured collection) → occasion (discovery mosaic) →
 *   brand voice (editorial, campaign, story) → trust (reviews).
 *
 * Background tones alternate on purpose — warm ivory and surface for
 * product density, sand and dusty rose for the editorial beats — so the
 * scroll has cadence.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <NewArrivals />
      <Bestsellers />
      <MoodSection />
      <NewInCollage />
      <ShopByBudget />
      <FeaturedCollection />
      <DiscoverySection />
      <EditorialSection />
      <CampaignSection />
      <BrandStory />
      <Testimonials />
    </>
  );
}
