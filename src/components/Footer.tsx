import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Company Identity */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
              {SITE_INFO.tagline}
            </p>
            <p className="text-xs font-medium text-ink-muted">
              Serving businesses in {SITE_INFO.markets.join(" & ")}.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-ink uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-muted transition-colors duration-150 hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-ink uppercase">
              Contact
            </h2>
            <div className="mt-4 space-y-3 text-sm text-ink-muted">
              <p>{SITE_INFO.companyName}</p>
              <p>{SITE_INFO.officeAddress}</p>
              <p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="font-medium text-ink underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                >
                  {SITE_INFO.email}
                </a>
              </p>
              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
                >
                  Discuss Your Project
                  <span aria-hidden="true" className="ml-1.5">
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_INFO.companyName}. All rights reserved.
          </p>
          <p>{SITE_INFO.positioning}</p>
        </div>
      </div>
    </footer>
  );
}
