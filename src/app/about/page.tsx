import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE_INFO, WHY_CHOOSE_ITEMS } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Happygd Technology PLT, a Malaysia-based technology solutions provider with more than 5 years of experience serving businesses in Malaysia and Singapore.",
  openGraph: {
    title: `About Us | ${SITE_INFO.companyName}`,
    description:
      "A core-led technology service provider supported by project-based technical collaborators, serving Malaysia and Singapore.",
    url: "/about",
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Visual Page Header */}
      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                About Us
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Reliable Business Technology Solutions for Malaysia and Singapore
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                {SITE_INFO.companyName} is a Malaysia-based technology solutions provider with{" "}
                {SITE_INFO.experience.toLowerCase()} of experience helping businesses build, integrate, and support dependable software systems.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-xs">
                <img
                  src="/images/about-collaboration.jpg"
                  alt="Software engineers collaborating on system architecture"
                  className="h-auto w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Model & Regional Focus */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Who We Are"
                title="Core-Led Engineering with Flexible Capacity"
                description="We operate as a core-led technology service provider supported by project-based technical collaborators."
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  This structure allows our clients to communicate directly with experienced technical leads while gaining access to specialized engineering and QA resources whenever project scope demands it.
                </p>
                <p>
                  Rather than imposing heavy layers of account management, we focus on clear technical communication, practical architecture decisions, and steady execution—whether we are developing a .NET backend, integrating third-party APIs, automating business workflows, or supporting production software.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-sm font-semibold tracking-wider text-ink uppercase">
                  Company Profile
                </h2>
                <dl className="mt-6 divide-y divide-border text-sm">
                  <div className="py-3.5 first:pt-0">
                    <dt className="text-xs font-medium text-ink-muted uppercase">
                      Company Name
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {SITE_INFO.companyName}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-ink-muted uppercase">
                      Positioning
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {SITE_INFO.positioning}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-ink-muted uppercase">
                      Business Experience
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {SITE_INFO.experience}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-ink-muted uppercase">
                      Office Address
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {SITE_INFO.officeAddress}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-xs font-medium text-ink-muted uppercase">
                      Target Markets
                    </dt>
                    <dd className="mt-1 font-semibold text-ink">
                      {SITE_INFO.markets.join(", ")}
                    </dd>
                  </div>
                  <div className="py-3.5 last:pb-0">
                    <dt className="text-xs font-medium text-ink-muted uppercase">
                      Contact Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${SITE_INFO.email}`}
                        className="font-semibold text-brand hover:underline"
                      >
                        {SITE_INFO.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Deliver Value */}
      <section className="border-t border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="Why Businesses Partner With Happygd"
            description="Every engagement is built around clarity, practicality, and dependable follow-through."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft font-mono text-xs font-bold text-brand">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold text-ink">
                Explore how we can support your technology roadmap
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Review our core services or reach out to discuss your upcoming requirements.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-alt"
              >
                View Services
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
