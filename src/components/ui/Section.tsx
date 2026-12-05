import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * Section — the standard vertical band on the homepage.
 *
 * Owns the vertical rhythm (padding + background) so no individual section
 * has to think about spacing, and so alternate bands can be created purely
 * by changing a variant.
 */

type Tone = "canvas" | "surface" | "sage" | "rose" | "sand" | "accent" | "ink";

const TONES: Record<Tone, string> = {
  canvas: "bg-ivory",
  surface: "bg-surface",
  sage: "bg-sage-800",
  rose: "bg-rose-800",
  sand: "bg-sand-600",
  accent: "bg-champagne",
  ink: "bg-charcoal-200",
};

interface SectionProps {
  children: ReactNode;
  tone?: Tone;
  /** Vertical padding. `tight` for dense grids, `loose` for editorial bands. */
  space?: "tight" | "default" | "loose" | "none";
  className?: string;
  id?: string;
  /** Set false for bands that manage their own full-bleed container. */
  contained?: boolean;
  as?: "section" | "div";
}

const SPACING = {
  none: "",
  tight: "py-12 sm:py-14",
  default: "py-14 sm:py-16 lg:py-20",
  loose: "py-16 sm:py-20 lg:py-24",
} as const;

export function Section({
  children,
  tone = "canvas",
  space = "default",
  className,
  id,
  contained = true,
  as: Tag = "section",
}: SectionProps) {
  return (
    <Tag id={id} className={cn(TONES[tone], SPACING[space], className)}>
      {contained ? <Container>{children}</Container> : children}
    </Tag>
  );
}
