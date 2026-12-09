export default function SectionHead({
  en,
  title,
  desc,
  tone = 'light',
  className = '',
}: {
  en: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    <header className={`rv ${className}`}>
      <p className={`kicker ${dark ? 'text-champagne' : 'text-vermilion'}`}>{en}</p>
      <h2 className={`mt-4 text-[26px] md:text-[38px] font-bold leading-[1.28] tracking-[-0.035em] ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {desc && <p className={`mt-5 max-w-[560px] text-[15px] md:text-[16px] leading-[1.75] ${dark ? 'text-white/70' : 'text-ink-soft'}`}>{desc}</p>}
    </header>
  );
}
