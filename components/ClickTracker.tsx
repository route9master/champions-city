'use client';
import { useEffect } from 'react';
import { track } from '@/lib/track';

// 전화·문자 링크 클릭을 한 곳에서 집계 (전환추적 자리)
export default function ClickTracker() {
  useEffect(() => {
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.startsWith('tel:')) track('call', { where: a.dataset.where || 'page' });
      else if (href.startsWith('sms:')) track('sms', { where: a.dataset.where || 'page' });
    };
    document.addEventListener('click', on, true);
    return () => document.removeEventListener('click', on, true);
  }, []);
  return null;
}
