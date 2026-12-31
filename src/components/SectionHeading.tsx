interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  headingId,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        id={headingId}
        className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}
