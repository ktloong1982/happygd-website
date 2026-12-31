"use client";

import { useState, type FormEvent } from "react";
import { ENGAGEMENT_MODELS, SERVICES, SITE_INFO } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    SERVICES[0]?.title ?? "Backend Development (Node.js & .NET)",
  ]);
  const [engagement, setEngagement] = useState(
    ENGAGEMENT_MODELS[0]?.title ?? "Project-Based Development"
  );
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const serviceList =
      selectedServices.length > 0
        ? selectedServices.join(", ")
        : "General Technology Consultation";

    const subjectParts = ["Project Inquiry", engagement];
    if (company.trim()) {
      subjectParts.push(company.trim());
    }

    const bodyLines = [
      `Name: ${name.trim() || "Not provided"}`,
      `Company: ${company.trim() || "Not provided"}`,
      `Engagement Model: ${engagement}`,
      `Services of Interest: ${serviceList}`,
      "",
      "Project / Support Details:",
      message.trim() || "Please share more details about your requirements.",
    ];

    const mailtoUrl = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
      subjectParts.join(" — ")
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-ink">
            Scope Your Project Inquiry
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Select your areas of interest to open a pre-filled email to{" "}
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="font-medium text-brand hover:underline"
            >
              {SITE_INFO.email}
            </a>
            .
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex shrink-0 items-center justify-center rounded-md border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-alt"
        >
          {copied ? "Email Copied" : "Copy Email Address"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        {/* Interactive Service Scope Selector */}
        <div>
          <span className="block text-sm font-medium text-ink">
            Services of Interest
          </span>
          <p className="mt-0.5 text-xs text-ink-muted">
            Select one or more capabilities you would like to discuss.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SERVICES.map((item) => {
              const active = selectedServices.includes(item.title);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleService(item.title)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-brand bg-brand text-white"
                      : "border-border bg-surface text-ink-muted hover:border-ink/30 hover:text-ink"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Engagement Model Selector */}
        <div>
          <label
            htmlFor="contact-engagement"
            className="block text-sm font-medium text-ink"
          >
            Preferred Engagement Model
          </label>
          <select
            id="contact-engagement"
            name="engagement"
            value={engagement}
            onChange={(e) => setEngagement(e.target.value)}
            className="mt-1.5 block w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none"
          >
            {ENGAGEMENT_MODELS.map((model) => (
              <option key={model.title} value={model.title}>
                {model.title} — {model.focus}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-ink"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ahmad Razak"
              className="mt-1.5 block w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brand focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-company"
              className="block text-sm font-medium text-ink"
            >
              Company Name
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Optional"
              className="mt-1.5 block w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brand focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-ink"
          >
            Project or Support Overview
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Briefly describe your system, integration needs, or timeline."
            className="mt-1.5 block w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            Submits directly via your default email application. No data is stored on this site.
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Open Email Draft
          </button>
        </div>
      </form>
    </div>
  );
}
