import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CASE_STUDIES, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Selected Project Experience",
  description:
    "Explore selected project experience by HAPPYGD across .NET 7, PHP, and Node.js in Malaysia.",
  openGraph: {
    title: `Selected Project Experience | ${SITE_INFO.companyName}`,
    description:
      "Selected project experience and technical scope delivered for businesses in Malaysia.",
    url: "/case-studies",
  },
  alternates: {
    canonical: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
              Selected Project Experience
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              How We Solve Practical Business Technology Challenges
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Below are selected project summaries across .NET 7, PHP, and Node.js illustrating how HAPPYGD supports payment integration, campaign &amp; CRM workflows, and MLM &amp; e-wallet platforms in Malaysia.
            </p>
            <p className="mt-3 text-xs text-ink-muted">
              Note: Client identities are kept confidential; summaries reflect verified project technologies without unverified metrics.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          {CASE_STUDIES.map((study) => (
            <div key={study.id} id={study.id} className="scroll-mt-24">
              <CaseStudyCard study={study} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-ink p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-white">
                Facing a Similar Technical Challenge?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Tell us about your current systems or integration goals. We will recommend a practical, right-sized approach.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-6 inline-flex shrink-0 items-center justify-center rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:mt-0"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
