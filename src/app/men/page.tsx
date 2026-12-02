import { createCategoryPage } from "@/lib/category-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Men",
  description:
    "Shop AllPastels men — considered essentials in cotton, linen and merino, from oxford shirts to weekend layers.",
  path: "/men",
});

export default createCategoryPage("men");
