"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  type FocusEvent as ReactFocusEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";
import { slotUrl, type ImageSlot } from "@/lib/images";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * MoodSection — "What are you looking for?".
 *
 * A continuous, draggable gallery rather than a static grid. Portrait cards
 * glide past on a seamless loop, pause the moment a pointer or focus enters,
 * and can be dragged by mouse or swiped by touch. The track is duplicated so
 * the loop has no visible seam, and the motion is driven by a single rAF loop
 * translating the track — cheap, smooth, and independent of React renders.
 */

interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  imageSlot: ImageSlot;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "women",
    title: "Women",
    subtitle: "Fluid dresses & soft tailoring",
    href: "/women",
    imageSlot: "categoryWomen",
  },
  {
    id: "men",
    title: "Men",
    subtitle: "Considered everyday essentials",
    href: "/men",
    imageSlot: "categoryMen",
  },
  {
    id: "kids",
    title: "Kids",
    subtitle: "Play-ready cotton & linen",
    href: "/kids",
    imageSlot: "categoryKids",
  },
  {
    id: "accessories",
    title: "Accessories",
    subtitle: "Bags, silk & finishing details",
    href: "/shop?category=accessories",
    imageSlot: "categoryAccessories",
  },
  {
    id: "new-edit",
    title: "The New Edit",
    subtitle: "The season's considered pieces",
    href: "/collections/the-new-edit",
    imageSlot: "collectionSoftStructure",
  },
  {
    id: "soft-structure",
    title: "Soft Structure",
    subtitle: "Tailoring that moves with you",
    href: "/collections/soft-structure",
    imageSlot: "collectionTailored",
  },
  {
    id: "warm-weather",
    title: "Warm Weather",
    subtitle: "Linen & canvas for long days",
    href: "/collections/warm-weather",
    imageSlot: "collectionSunlit",
  },
  {
    id: "after-dark",
    title: "After Dark",
    subtitle: "A little shine, held back",
    href: "/collections/after-dark",
    imageSlot: "moodParty",
  },
];

const COPIES = 3;

function GalleryCard({ item, clone }: { item: GalleryItem; clone: boolean }) {
  return (
    <Link
      href={item.href}
      data-card=""
      draggable={false}
      tabIndex={clone ? -1 : undefined}
      aria-hidden={clone || undefined}
      className="group block w-[196px] shrink-0 sm:w-[240px] lg:w-[264px]"
    >
      <span className="relative block aspect-[3/4] overflow-hidden rounded-[var(--radius-media)] bg-sand-700">
        <Image
          src={slotUrl(item.imageSlot, { width: 700, aspect: "portrait" })}
          alt={clone ? "" : `${item.title} at AllPastels`}
          fill
          draggable={false}
          sizes="(max-width: 640px) 200px, 270px"
          className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[var(--radius-media)] ring-1 ring-inset ring-ink/5"
        />
      </span>

      <span className="mt-4 flex items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="block font-display text-lg leading-tight tracking-[-0.01em] text-ink">
            {item.title}
          </span>
          <span className="mt-1 block truncate text-xs text-body">
            {item.subtitle}
          </span>
        </span>

        <span
          aria-hidden="true"
          className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-300 group-hover:border-rose-300 group-hover:bg-rose-300 group-hover:text-warm-white"
        >
          <ArrowRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}

function InfiniteGallery() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const setWidthRef = useRef(0);
  const speedRef = useRef(30);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const draggingRef = useRef(false);
  const dragRef = useRef({ pointerId: -1, startX: 0, startOffset: 0, moved: false });
  const reduced = useReducedMotion();

  // Measure one full set of cards (so the loop wraps seamlessly) and pick a
  // speed appropriate to the viewport.
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const first = track.children[0] as HTMLElement | undefined;
      const marker = track.children[GALLERY_ITEMS.length] as HTMLElement | undefined;
      if (first && marker) {
        const width = marker.offsetLeft - first.offsetLeft;
        if (width > 0) setWidthRef.current = width;
      }
      speedRef.current = window.innerWidth < 640 ? 22 : 30;
    };

    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);

    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  // Single animation loop: advance the offset, wrap at one set width, and write
  // the transform directly to the DOM so a frame never triggers a re-render.
  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const track = trackRef.current;
      const dt = Math.min((now - last) / 1000, 0.064);
      last = now;

      if (track) {
        const paused = hoverRef.current || focusRef.current || draggingRef.current;
        if (!reduced && !paused) {
          offsetRef.current += speedRef.current * dt;
        }

        const setWidth = setWidthRef.current;
        if (setWidth > 0) {
          while (offsetRef.current >= setWidth) offsetRef.current -= setWidth;
          while (offsetRef.current < 0) offsetRef.current += setWidth;
        }

        track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduced]);

  const wrap = (value: number) => {
    const setWidth = setWidthRef.current;
    if (setWidth <= 0) return value;
    let next = value;
    while (next >= setWidth) next -= setWidth;
    while (next < 0) next += setWidth;
    return next;
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    draggingRef.current = true;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
    track.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || event.pointerId !== dragRef.current.pointerId) return;

    const delta = event.clientX - dragRef.current.startX;
    if (Math.abs(delta) > 6) dragRef.current.moved = true;
    offsetRef.current = wrap(dragRef.current.startOffset - delta);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerId !== dragRef.current.pointerId) return;
    draggingRef.current = false;
    const track = trackRef.current;
    if (track?.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }

    // Pointer capture can swallow the boundary event, so re-evaluate hover from
    // the geometry to avoid getting stuck paused after a drag.
    if (event.pointerType === "mouse") {
      const rect = viewportRef.current?.getBoundingClientRect();
      hoverRef.current =
        !!rect &&
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
    }
  };

  // A drag should never fire the card link underneath it.
  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.moved = false;
    }
  };

  // Keyboard focus pauses the loop and brings the focused card into view.
  const onFocusCapture = (event: ReactFocusEvent<HTMLDivElement>) => {
    focusRef.current = true;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-card]");
    if (!viewport || !track || !card) return;

    const pad = 28;
    const left = card.offsetLeft;
    const right = left + card.offsetWidth;
    const viewLeft = offsetRef.current;
    const viewRight = viewLeft + viewport.clientWidth;

    if (left < viewLeft + pad) offsetRef.current = Math.max(0, left - pad);
    else if (right > viewRight - pad) offsetRef.current = right - viewport.clientWidth + pad;
  };

  const onBlurCapture = (event: ReactFocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      focusRef.current = false;
    }
  };

  return (
    <div ref={viewportRef} className="relative mt-12 sm:mt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface via-surface/70 to-transparent sm:w-24"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface via-surface/70 to-transparent sm:w-24"
      />

      <div
        ref={trackRef}
        role="region"
        aria-label="Category gallery — drag or swipe to explore"
        className="relative flex w-max cursor-grab touch-pan-y select-none gap-3 py-1 will-change-transform active:cursor-grabbing sm:gap-5 lg:gap-6"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") hoverRef.current = true;
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && !draggingRef.current) hoverRef.current = false;
        }}
        onFocusCapture={onFocusCapture}
        onBlurCapture={onBlurCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        {Array.from({ length: COPIES }).map((_, copy) =>
          GALLERY_ITEMS.map((item) => (
            <GalleryCard key={`${copy}-${item.id}`} item={item} clone={copy > 0} />
          )),
        )}
      </div>
    </div>
  );
}

export function MoodSection() {
  return (
    <Section id="mood" tone="surface" space="loose" contained={false}>
      <Container>
        <SectionHeading
          eyebrow="The AllPastels Experience"
          title="What are you looking for?"
          description="Explore pieces made for your mood."
          action={
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-rose-300 hover:text-rose-300"
            >
              Explore All
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          }
        />
      </Container>

      <InfiniteGallery />
    </Section>
  );
}
