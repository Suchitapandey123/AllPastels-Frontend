import { createCategoryPage } from "@/lib/category-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Women",
  description:
    "Shop AllPastels women — fluid dresses, soft tailoring, knitwear and layers in linen, cotton, silk and merino.",
  path: "/women",
});

export default createCategoryPage("women");
