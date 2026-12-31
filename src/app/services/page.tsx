import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ENGAGEMENT_MODELS, SERVICES, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore HAPPYGD services: Node.js & .NET Backend Development, PHP legacy system support, API & System Integration, Software Maintenance & Technical Support, Business Process Automation, AI Integration, and QA Outsourcing.",
  openGraph: {
    title: `Services | ${SITE_INFO.companyName}`,
    description:
      "Practical software development, API integration, maintenance, automation, AI integration, and QA outsourcing for businesses in Malaysia and Singapore.",
    url: "/services",
  },
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Visual Page Header */}
      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                Services
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Technology Solutions Tailored to Business Operations
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                From Node.js and .NET backend development and PHP legacy system support to API integration, software maintenance, business automation, AI integration, and QA outsourcing.
              </p>

              {/* Quick Jump Links */}
              <nav aria-label="Service categories" className="mt-8 flex flex-wrap gap-2">
                {SERVICES.map((service) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    {service.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-xs">
                <img
                  src="/images/services-integration.jpg"
                  alt="API integration, workflow automation, and AI document processing"
                  className="h-auto w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Breakdown */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-xl border border-border bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-soft text-brand">
                      <ServiceIcon serviceId={service.id} className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-ink-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                  <p className="mt-4 rounded-lg bg-surface px-4 py-3 text-sm leading-relaxed text-ink-muted">
                    <span className="font-semibold text-ink">Best suited for: </span>
                    {service.idealFor}
                  </p>
                </div>

                <div className="border-t border-border pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
                    Key Capabilities
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-3 text-sm font-medium text-ink"
                      >
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="border-t border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Engagement Options"
                title="Flexible Ways to Work Together"
                description="Choose an engagement structure that fits your project timeline, support requirements, and internal team."
              />
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-surface p-2">
                <img
                  src="/images/qa-reliability.jpg"
                  alt="Quality assurance and system reliability verification"
                  className="h-auto w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.title}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <p className="text-xs font-semibold tracking-wider text-brand uppercase">
                  {model.focus}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {model.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {model.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-ink p-8 text-white sm:flex sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">
                Have a specific system or integration challenge?
              </h2>
              <p className="mt-1 text-sm text-zinc-300">
                Contact us at{" "}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="font-semibold text-red-400 hover:underline"
                >
                  {SITE_INFO.email}
                </a>{" "}
                to discuss scope and availability.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-5 inline-flex shrink-0 items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:mt-0"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
