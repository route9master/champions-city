// 대표번호는 화면 노출용, 문자 수신번호는 배열 조립(평문 DOM 노출 방지)
export const SITE_NAME = '챔피언스시티 1차';
export const TEL = '1555-1729';
export const TEL_HREF = 'tel:15551729';

const SMS_PARTS = ['010', '4466', '5889'];
export const smsNumber = () => SMS_PARTS.join('');

export function smsHref(body: string) {
  const num = smsNumber();
  const enc = encodeURIComponent(body);
  if (typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Macintosh/i.test(navigator.userAgent)) {
    return `sms:${num}&body=${enc}`;
  }
  return `sms:${num}?body=${enc}`;
}

export const QUICK_SMS_BODY = `[${SITE_NAME}] 관심고객 상담 요청드립니다.\n성함: \n관심타입: `;
