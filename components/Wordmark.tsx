export default function Wordmark({ className = '', size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const s =
    size === 'lg'
      ? { top: 'text-[15px] md:text-[18px]', main: 'text-[40px] md:text-[64px]' }
      : size === 'sm'
        ? { top: 'text-[8px]', main: 'text-[15px]' }
        : { top: 'text-[9px]', main: 'text-[19px]' };
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="ALL NEW CHAMPIONS CITY">
      <span className={`${s.top} font-semibold tracking-[0.04em]`}>ALL NEW</span>
      <span className={`${s.main} font-extrabold tracking-[-0.035em] leading-[0.92] mt-[0.12em]`}>
        CHAMPIONS
        <br />
        CITY
      </span>
    </span>
  );
}
