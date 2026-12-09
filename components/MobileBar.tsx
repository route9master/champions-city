'use client';
import { TEL_HREF, smsHref, QUICK_SMS_BODY } from '@/lib/contact';
import { track } from '@/lib/track';

export default function MobileBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-maroon text-white md:hidden pb-[env(safe-area-inset-bottom)]" aria-label="빠른 상담">
      <a href={TEL_HREF} data-where="mobilebar" className="flex h-14 items-center justify-center text-[15px] font-semibold">
        전화 상담
      </a>
      <a
        href="#"
        data-where="mobilebar"
        onClick={(e) => {
          e.preventDefault();
          track('sms', { where: 'mobilebar' });
          window.location.href = smsHref(QUICK_SMS_BODY);
        }}
        className="flex h-14 items-center justify-center border-x border-white/10 text-[15px] font-semibold"
      >
        문자 상담
      </a>
      <a href="#interest" className="flex h-14 items-center justify-center bg-vermilion text-[15px] font-semibold">
        관심고객 등록
      </a>
    </nav>
  );
}
