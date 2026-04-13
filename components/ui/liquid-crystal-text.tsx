"use client";

import { cn } from "@/lib/utils";

type Props = {
  children: string;
  className?: string;
  /** Animate each character with a slight delay (wave effect) */
  splitChars?: boolean;
  as?: "span" | "div" | "p";
};

/**
 * Text styled like the Liquid Crystal shader: shifting multi-color gradient + soft hue pulse.
 */
export function LiquidCrystalText({
  children,
  className,
  splitChars = false,
  as: Tag = "span",
}: Props) {
  if (!splitChars) {
    return <Tag className={cn("liquid-crystal-text", className)}>{children}</Tag>;
  }

  const chars = children.split("");
  return (
    <Tag className={cn("liquid-crystal-text-inline", className)} aria-label={children}>
      {chars.map((c, i) => (
        <span
          key={`${i}-${c}`}
          className="liquid-crystal-char"
          style={{ animationDelay: `${i * 0.06}s` }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </Tag>
  );
}
