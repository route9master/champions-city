// 전환추적 자리 — 구글 태그(NEXT_PUBLIC_GTAG_ID) 및 전환 라벨 환경변수가 있을 때만 동작
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const SEND_TO: Record<string, string | undefined> = {
  call: process.env.NEXT_PUBLIC_ADS_CONV_CALL,
  sms: process.env.NEXT_PUBLIC_ADS_CONV_SMS,
  form: process.env.NEXT_PUBLIC_ADS_CONV_FORM,
};

export function track(kind: 'call' | 'sms' | 'form', params: Params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer?.push({ event: `cc_${kind}`, ...params });
  if (!window.gtag) return;
  window.gtag('event', `cc_${kind}`, params);
  const sendTo = SEND_TO[kind];
  if (sendTo) window.gtag('event', 'conversion', { send_to: sendTo });
}
