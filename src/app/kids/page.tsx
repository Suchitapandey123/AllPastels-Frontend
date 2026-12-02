import { createCategoryPage } from "@/lib/category-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kids",
  description:
    "Shop AllPastels kids — play-ready cotton, linen and organic jersey for babies, toddlers and older children.",
  path: "/kids",
});

export default createCategoryPage("kids");
