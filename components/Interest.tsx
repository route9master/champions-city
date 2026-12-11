'use client';
import { useEffect, useState } from 'react';
import { SITE_NAME, TEL, TEL_HREF, smsHref, QUICK_SMS_BODY } from '@/lib/contact';
import { track, trackLeadConversion } from '@/lib/track';
import { unitGroups } from '@/data/units';

const isMobile = () => typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

export default function Interest() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('');
  const [vDate, setVDate] = useState('');
  const [vTime, setVTime] = useState('');
  const [today, setToday] = useState('');
  useEffect(() => {
    const d = new Date();
    setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
  }, []);
  const [agree, setAgree] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [err, setErr] = useState('');
  const [desktopMsg, setDesktopMsg] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setType((e as CustomEvent<string>).detail);
    window.addEventListener('cc:type', on);
    return () => window.removeEventListener('cc:type', on);
  }, []);

  const fmtPhone = (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length < 4) return d;
    if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
    return `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (name.trim().length < 2) return setErr('성함을 입력해 주세요.');
    if (!/^01[016789]-?\d{3,4}-?\d{4}$/.test(phone)) return setErr('휴대폰 번호를 정확히 입력해 주세요.');
    if (!type) return setErr('관심타입을 선택해 주세요.');
    if (!vDate) return setErr('방문 희망일을 선택해 주세요.');
    if (!agree) return setErr('개인정보 수집 및 이용에 동의해 주세요.');
    const [yy, mm, dd] = vDate.split('-');
    const wd = '일월화수목금토'[new Date(Number(yy), Number(mm) - 1, Number(dd)).getDay()];
    const visit = `${yy}.${mm}.${dd}(${wd}) ${vTime || '시간 미정'}`;
    const body = `[${SITE_NAME} 관심고객 등록]\n성함: ${name.trim()}\n연락처: ${phone}\n관심타입: ${type}\n방문희망: ${visit}`;
    if (!isMobile()) {
      // PC는 문자 전송 불가 → 등록 실패로 보고 전환 미실행
      setDesktopMsg(true);
      return;
    }
    track('form', { type });
    trackLeadConversion(() => {
      window.location.href = smsHref(body);
    });
  };

  const field = 'h-14 w-full border border-white/25 bg-transparent px-4 text-[16px] text-white placeholder:text-white/40 focus:border-champagne focus:outline-none';

  return (
    <section id="interest" className="bg-maroon py-24 md:py-32 text-white">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-[30px] md:text-[42px] font-bold leading-[1.25] tracking-[-0.025em]">
            챔피언스시티 1차
            <br />
            관심고객 등록
          </h2>
          <p className="mt-6 max-w-[440px] text-[16px] leading-[1.8] text-white/70">
            성함과 연락처, 방문 희망일시를 남겨주시면 챔피언스시티 1차 상담과 방문 안내를 도와드립니다.
          </p>
          <div className="mt-12 border-t border-white/15 pt-8">
            <p className="text-[14px] text-white/60">대표번호</p>
            <a href={TEL_HREF} data-where="interest" className="mt-1 block font-num text-[42px] md:text-[52px] font-extrabold tracking-[-0.02em] text-white tabular-nums">
              {TEL}
            </a>
            <a
              href="#"
              data-where="interest-quick"
              onClick={(e) => {
                e.preventDefault();
                track('sms', { where: 'interest-quick' });
                window.location.href = smsHref(QUICK_SMS_BODY);
              }}
              className="mt-5 inline-flex h-11 items-center border border-white/30 px-5 text-[15px] font-semibold hover:bg-white hover:text-maroon transition-colors"
            >
              문자로 바로 상담하기
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="lg:col-span-6 lg:col-start-7 flex flex-col gap-4" noValidate>
          <label className="block">
            <span className="mb-2 block text-[14px] text-white/70">성함</span>
            <input className={field} value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" autoComplete="name" maxLength={20} />
          </label>
          <label className="block">
            <span className="mb-2 block text-[14px] text-white/70">연락처</span>
            <input
              className={`${field} tabular-nums`}
              value={phone}
              onChange={(e) => setPhone(fmtPhone(e.target.value))}
              placeholder="010-0000-0000"
              inputMode="numeric"
              autoComplete="tel"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-[14px] text-white/70">관심타입</span>
            <select className={`${field} appearance-none [&>*]:text-ink`} value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">선택해 주세요</option>
              {unitGroups.map((g) => (
                <optgroup key={g.key} label={g.key === 'PENT' ? '펜트하우스' : `${g.key}㎡`}>
                  {g.items.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.id}
                    </option>
                  ))}
                </optgroup>
              ))}
              <option value="미정">아직 정하지 않음</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-2 block text-[14px] text-white/70">방문 희망일</span>
              <input
                type="date"
                className={`${field} [color-scheme:dark]`}
                value={vDate}
                min={today || undefined}
                onChange={(e) => setVDate(e.target.value)}
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-[14px] text-white/70">방문 희망 시간</span>
              <input
                type="time"
                className={`${field} [color-scheme:dark]`}
                value={vTime}
                step={600}
                onChange={(e) => setVTime(e.target.value)}
              />
            </label>
          </div>

          <div className="mt-2 border-t border-white/15 pt-5">
            <div className="flex items-center justify-between gap-4">
              <label className="flex cursor-pointer items-center gap-3 text-[15px]">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="h-5 w-5 accent-vermilion" />
                개인정보 수집 및 이용에 동의합니다 (필수)
              </label>
              <button type="button" onClick={() => setShowPolicy((s) => !s)} className="shrink-0 text-[14px] text-white/60 underline underline-offset-4" aria-expanded={showPolicy}>
                {showPolicy ? '닫기' : '내용 보기'}
              </button>
            </div>
            {showPolicy && (
              <div className="mt-4 bg-maroon-deep p-4 text-[14px] leading-[1.8] text-white/65">
                수집 항목: 성함, 연락처, 관심타입, 방문 희망일시 · 이용 목적: 분양 상담 및 방문 안내 · 보유 기간: 상담 목적 달성 후 지체 없이 파기(최대 1년)
                <br />
                입력하신 정보는 고객님의 휴대폰 문자 앱을 통해 상담 번호로 전송됩니다. 동의를 거부할 수 있으며, 거부 시 등록이 제한됩니다.{' '}
                <a href="/privacy/" className="underline underline-offset-2">
                  개인정보처리방침
                </a>
              </div>
            )}
          </div>

          {err && (
            <p role="alert" className="text-[15px] font-medium text-[#FFB59E]">
              {err}
            </p>
          )}
          {desktopMsg && (
            <p role="status" className="bg-white/10 p-4 text-[15px] leading-[1.7]">
              PC에서는 문자 전송이 지원되지 않습니다. 휴대폰에서 다시 등록해 주시거나 대표번호 <b className="tabular-nums">{TEL}</b>로 연락 주세요.
            </p>
          )}
          <button type="submit" className="btn mt-2 h-14 w-full bg-vermilion text-[16px] text-white hover:bg-[#b33412]">
            관심고객 등록하기
          </button>
          <p className="text-[14px] leading-[1.6] text-white/50">버튼을 누르면 문자 앱이 열리고 입력 내용이 자동으로 작성됩니다. 전송 버튼을 눌러 등록을 완료해 주세요.</p>
        </form>
      </div>
    </section>
  );
}
