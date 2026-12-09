export default function ChapterCover({
  no,
  en,
  kicker,
  title,
  desc,
  image,
  alt,
  bg,
  tone,
  text = 'text-white',
  credit,
  reverse = false,
}: {
  no: string;
  en: [string, string];
  kicker: string;
  title: string;
  desc: React.ReactNode;
  image: string;
  alt: string;
  bg: string;
  tone: string;
  text?: string;
  credit?: string;
  reverse?: boolean;
}) {
  return (
    <div className={`${bg} ${text}`}>
      <div className={`grid md:grid-cols-12 ${reverse ? 'md:[direction:rtl]' : ''}`}>
        <div className="relative md:col-span-7 [direction:ltr] aspect-[4/3] md:aspect-auto md:min-h-[640px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute left-4 bottom-3 text-[10px] text-white/80">{credit ?? '※ 상기 이미지는 소비자의 이해를 돕기 위한 CG로 실제와 다를 수 있습니다.'}</span>
        </div>
        <div className="md:col-span-5 [direction:ltr] flex flex-col justify-between px-6 py-12 md:px-12 md:py-14">
          <p className={`font-serif ${tone} text-[64px] md:text-[96px] leading-[0.92] tracking-[-0.02em] rv`}>
            {en[0]}
            <br />
            {en[1]}
          </p>
          <div className="mt-16 md:mt-0 md:text-right rv rv-d1">
            <p className="text-[11px] tracking-[0.2em] opacity-70">CHAPTER {no}</p>
            <p className="mt-5 text-[18px] md:text-[20px] font-semibold leading-snug">{kicker}</p>
            <p className="mt-1 text-[18px] md:text-[20px] font-bold tracking-[-0.01em]">{title}</p>
            <p className="mt-5 text-[14px] leading-[1.8] opacity-80">{desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
