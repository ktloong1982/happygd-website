import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ENGAGEMENT_MODELS, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact HAPPYGD (Happygd Technology PLT) at info@happygd-tech.com to discuss Node.js & .NET development, PHP system support, API integration, software maintenance, business automation, AI integration, or QA outsourcing.",
  openGraph: {
    title: `Contact Us | ${SITE_INFO.companyName}`,
    description:
      "Get in touch with Happygd Technology PLT to discuss your project or technical support needs.",
    url: "/contact",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
              Contact Us
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Discuss Your Project With HAPPYGD
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Share your project goals, system integration requirements, or ongoing support needs. We serve businesses across {SITE_INFO.markets.join(" and ")}.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Inquiry Composer */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Direct Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-border bg-white p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-ink">
                  Direct Contact
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  For project inquiries, technical support discussions, or QA outsourcing requests, email us directly:
                </p>

                <div className="mt-5 rounded-md border border-border bg-surface p-4">
                  <p className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="mt-1 inline-block text-base font-semibold text-brand hover:underline"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>

                <dl className="mt-6 space-y-4 border-t border-border pt-6 text-sm">
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Company
                    </dt>
                    <dd className="mt-1 font-medium text-ink">
                      {SITE_INFO.companyName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Office Address
                    </dt>
                    <dd className="mt-1 font-medium text-ink">
                      {SITE_INFO.officeAddress}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Target Markets
                    </dt>
                    <dd className="mt-1 font-medium text-ink">
                      {SITE_INFO.markets.join(" & ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Delivery Model
                    </dt>
                    <dd className="mt-1 text-ink-muted">
                      {SITE_INFO.businessModel}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-lg border border-border bg-white p-6">
                <h2 className="text-sm font-semibold tracking-wider text-ink uppercase">
                  Engagement Models
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                  {ENGAGEMENT_MODELS.map((model) => (
                    <li key={model.title} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-ink">{model.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Static-safe Email Draft Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
