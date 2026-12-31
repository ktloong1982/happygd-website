import Link from "next/link";
import type { CaseStudy } from "@/data/site";

interface CaseStudyCardProps {
  study: CaseStudy;
  compact?: boolean;
}

export function CaseStudyCard({ study, compact = false }: CaseStudyCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-[11px] font-semibold text-brand">
            {study.sector}
          </span>
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-ink">
              {study.technology}
            </span>
            <span className="text-xs font-medium text-ink-muted">
              {study.market}
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-ink">
          {study.title}
        </h3>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
          <div>
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Challenge
            </p>
            <p className="mt-1">{study.challenge}</p>
          </div>

          {!compact && (
            <div>
              <p className="text-xs font-semibold tracking-wider text-ink uppercase">
                Solution
              </p>
              <p className="mt-1">{study.solution}</p>
            </div>
          )}

          <div>
            <p className="text-xs font-semibold tracking-wider text-ink uppercase">
              Outcome
            </p>
            <p className="mt-1">{study.outcome}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <div className="flex flex-wrap gap-1.5">
          {study.servicesUsed.map((service) => (
            <span
              key={service}
              className="rounded-md border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-muted"
            >
              {service}
            </span>
          ))}
        </div>

        {compact && (
          <div className="mt-4">
            <Link
              href={`/case-studies#${study.id}`}
              className="inline-flex items-center text-sm font-semibold text-ink transition-colors hover:text-brand"
            >
              View project details
              <span aria-hidden="true" className="ml-1.5">
                &rarr;
              </span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
