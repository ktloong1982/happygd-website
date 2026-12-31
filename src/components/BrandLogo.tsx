import Link from "next/link";
import { SITE_INFO } from "@/data/site";

interface BrandLogoProps {
  href?: string;
  className?: string;
}

/**
 * Reusable company logo component.
 *
 * Displays the HAPPYGD brand mark in the brand red accent.
 * When the final red logo asset is provided, replace the inner <span> block
 * with an <img src="/logo.svg" alt={SITE_INFO.shortName} ... /> or Next <Image />.
 */
export function BrandLogo({ href = "/", className = "" }: BrandLogoProps) {
  const content = (
    <span className={`inline-flex items-center leading-none ${className}`}>
      <span className="text-xl font-extrabold tracking-tight text-brand sm:text-2xl">
        {SITE_INFO.shortName}
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label={`${SITE_INFO.shortName} — Home`}
      className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {content}
    </Link>
  );
}
