/** Big headline + subtitle at the top of each page. */
export function PageHeader({
  title,
  subtitle,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  return (
    <header className="rise min-w-0">
      {eyebrow && (
        <p className="mb-2 text-[12px] font-semibold tracking-[0.16em] text-accent-ink uppercase">{eyebrow}</p>
      )}
      <h1 className="text-[clamp(2.1rem,5.4vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.035em] text-balance">
        {title}
      </h1>
      {subtitle && <p className="mt-3 max-w-2xl text-[16px] text-muted sm:text-[17px]">{subtitle}</p>}
    </header>
  );
}
