import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f3ed",
    theme_color: "#f7f3ed",
    icons: [
      {
        src: "/allpastels-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
