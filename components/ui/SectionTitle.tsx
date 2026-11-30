type SectionTitleProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionTitle({
  title,
  subtitle,
  className = "",
}: SectionTitleProps) {
  return (
    <div
      className={`flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:pt-8 ${className}`.trim()}
    >
      <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink">
        {title}
      </h2>
      {subtitle ? (
        <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-right sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
