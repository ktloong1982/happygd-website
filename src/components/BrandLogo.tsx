import Link from "next/link";
import { SITE_INFO } from "@/data/site";

interface BrandLogoProps {
  href?: string;
  className?: string;
}

/**
 * Reusable company logo component.
 *
 * Currently renders a temporary text-based placeholder in the brand red accent.
 * When the final red logo asset is provided, replace the inner <span> block
 * with an <img src="/logo.svg" alt={SITE_INFO.companyName} ... /> or Next <Image />.
 */
export function BrandLogo({ href = "/", className = "" }: BrandLogoProps) {
  const content = (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="text-lg font-bold tracking-tight text-brand sm:text-xl">
        HAPPYGD
      </span>
      <span className="mt-0.5 text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
        Technology PLT
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label={`${SITE_INFO.companyName} — Home`}
      className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      {content}
    </Link>
  );
}
