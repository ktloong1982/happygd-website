import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import {
  CASE_STUDIES,
  ENGAGEMENT_MODELS,
  SERVICES,
  SITE_INFO,
  WHY_CHOOSE_ITEMS,
} from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE_INFO.companyName} | ${SITE_INFO.positioning}`,
  description:
    "HAPPYGD (Happygd Technology PLT) helps businesses in Malaysia and Singapore build, integrate, and maintain reliable software systems—from Node.js and .NET backend development to API integration, business automation, and QA outsourcing.",
  openGraph: {
    title: `${SITE_INFO.companyName} | ${SITE_INFO.positioning}`,
    description: SITE_INFO.heroSupportingText,
    url: "/",
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Split Visual Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold tracking-[0.1em] text-brand uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {SITE_INFO.shortName}
              </p>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:leading-[1.12]">
                {SITE_INFO.positioning}
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
                {SITE_INFO.heroSupportingText}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Discuss Your Project
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-md border border-border bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface"
                >
                  Explore Services
                </Link>
              </div>

              {/* Factual Context Strip */}
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-7 sm:grid-cols-3">
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    Experience
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {SITE_INFO.experience}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    Markets
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {SITE_INFO.markets.join(" & ")}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    Model
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    Core-led delivery
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-sm">
                <div className="overflow-hidden rounded-xl bg-white">
                  <img
                    src="/images/hero-tech.jpg"
                    alt="Enterprise backend architecture, API integration nodes, and cloud infrastructure"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-4 py-3 text-xs">
                  <span className="font-semibold text-ink">
                    {SITE_INFO.tagline}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                    Malaysia &amp; Singapore
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section aria-labelledby="services-heading" className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              headingId="services-heading"
              eyebrow="Core Capabilities"
              title="Technology Services Built for Business Reliability"
              description="Practical engineering, system integration, automation, and quality assurance tailored to your operational needs."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              View all services
              <span aria-hidden="true" className="ml-1.5">
                &rarr;
              </span>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          {/* Visual Integration Highlight Strip */}
          <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-2xl border border-border bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-surface">
                <img
                  src="/images/services-integration.jpg"
                  alt="API integration, automated workflows, and AI-assisted data processing"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                Connected Architecture
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">
                From Node.js &amp; .NET Backends to Automated Business Workflows
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                We help businesses build with Node.js and .NET, maintain existing PHP systems, and connect payment gateways and modern AI services into cohesive, maintainable operations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
                >
                  Explore Service Details
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
                >
                  Request a Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Happygd — Visual Split */}
      <section aria-labelledby="why-happygd-heading" className="border-t border-border bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                headingId="why-happygd-heading"
                eyebrow="Why Choose HAPPYGD"
                title="A Practical Partner Focused on Long-Term Value"
                description="We combine direct technical accountability with flexible capacity to support businesses across Malaysia and Singapore."
              />
              <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface p-2">
                <img
                  src="/images/about-collaboration.jpg"
                  alt="Software engineering team collaborating on system architecture"
                  className="h-auto w-full rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-brand/35"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft font-mono text-xs font-bold text-brand">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Project Experience */}
      <section aria-labelledby="project-experience-heading" className="border-t border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              headingId="project-experience-heading"
              eyebrow="Selected Project Experience"
              title="Practical Solutions in Action"
              description="Representative project experience showing how we support payment integration, campaign & CRM workflows, and MLM & e-wallet platforms."
            />
            <Link
              href="/case-studies"
              className="inline-flex shrink-0 items-center text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              View project experience
              <span aria-hidden="true" className="ml-1.5">
                &rarr;
              </span>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((study) => (
              <CaseStudyCard key={study.id} study={study} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models — High-Contrast Charcoal Band */}
      <section aria-labelledby="engagement-heading" className="bg-ink py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-red-400 uppercase">
              How We Work
            </p>
            <h2
              id="engagement-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Engagement Models
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-300">
              Structured collaboration options designed to match your project scope, maintenance needs, and internal capacity.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.title}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/5 p-6 transition-colors duration-150 hover:border-red-400/50 hover:bg-white/[0.08]"
              >
                <div>
                  <p className="text-xs font-semibold tracking-wider text-red-400 uppercase">
                    {model.focus}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {model.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section aria-labelledby="home-contact-heading" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                Start a Conversation
              </p>
              <h2
                id="home-contact-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Ready to Discuss Your Technology Needs?
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
                Whether you need Node.js or .NET backend development, PHP system maintenance, API integration, or QA support, reach out directly at{" "}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="font-semibold text-ink underline decoration-brand underline-offset-4 hover:text-brand"
                >
                  {SITE_INFO.email}
                </a>
                .
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Discuss Your Project
                </Link>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center justify-center rounded-md border border-border bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-alt"
                >
                  Email Us Directly
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-xl border border-border bg-white p-2">
                <img
                  src="/images/qa-reliability.jpg"
                  alt="Software reliability verification and API testing visual"
                  className="h-auto w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
