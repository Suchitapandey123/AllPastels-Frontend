import { announcements } from "@/data/site";

/**
 * AnnouncementBar — a slim band above the navbar carrying rotating
 * service messages.
 *
 * Static by design: the messages cross-fade on a CSS-only loop rather than
 * pulling in a carousel or a timer, so it costs no JavaScript. The track is
 * duplicated once purely so the -50% marquee loops seamlessly.
 */
export function AnnouncementBar() {
  return (
    <div className="ap-announce relative overflow-hidden border-b border-rose-700/40 bg-blush text-espresso">
      <div className="ap-anim-marquee flex w-max" role="region" aria-label="Store announcements">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {announcements.map((message) => (
              <li
                key={message}
                className="flex items-center whitespace-nowrap px-7 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-espresso/90"
              >
                {message}
                <span
                  aria-hidden="true"
                  className="ml-7 h-1 w-1 rounded-full bg-rose-300/70"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
