export default function Wordmark({ className = '', size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const s =
    size === 'lg'
      ? { top: 'text-[16px] md:text-[18px]', main: 'text-[40px] md:text-[64px]' }
      : size === 'sm'
        ? { top: 'text-[8px]', main: 'text-[16px]' }
        : { top: 'text-[9px]', main: 'text-[19px]' };
  return (
    <span className={`inline-flex flex-col leading-none ${className}`} aria-label="ALL NEW CHAMPIONS CITY">
      <span className={`${s.top} font-semibold tracking-[0.04em]`}>ALL NEW</span>
      <span className={`${s.main} font-extrabold tracking-[-0.02em] leading-[0.92] mt-[0.12em]`}>
        CHAMPIONS
        <br />
        CITY
      </span>
    </span>
  );
}
