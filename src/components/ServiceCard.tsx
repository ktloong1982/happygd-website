import Link from "next/link";
import { ServiceIcon } from "@/components/ServiceIcon";
import type { ServiceItem } from "@/data/site";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  showLearnMore?: boolean;
}

export function ServiceCard({
  service,
  index,
  showLearnMore = true,
}: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-border bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
            <ServiceIcon serviceId={service.id} className="h-5 w-5" />
          </div>
          {typeof index === "number" && (
            <span className="font-mono text-xs font-semibold text-ink-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
        </div>

        <h3 className="mt-5 text-lg font-semibold text-ink">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {service.summary}
        </p>

        <ul className="mt-5 space-y-2 border-t border-border pt-4">
          {service.capabilities.map((capability) => (
            <li
              key={capability}
              className="flex items-start gap-2.5 text-sm text-ink"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                aria-hidden="true"
              />
              <span>{capability}</span>
            </li>
          ))}
        </ul>
      </div>

      {showLearnMore && (
        <div className="mt-6 pt-2">
          <Link
            href={`/services#${service.id}`}
            className="inline-flex items-center text-sm font-semibold text-ink transition-colors group-hover:text-brand"
          >
            Explore capability
            <span
              aria-hidden="true"
              className="ml-1.5 transition-transform duration-150 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>
      )}
    </article>
  );
}
