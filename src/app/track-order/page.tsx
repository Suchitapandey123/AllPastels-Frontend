import { TrackOrderClient } from "@/components/orders/TrackOrderClient";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Track your order",
  description:
    "Look up an AllPastels order with your order number and checkout email.",
  path: "/track-order",
  noIndex: true,
});

export default function Page() {
  return <TrackOrderClient />;
}
