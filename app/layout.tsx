import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@fontsource/libre-caslon-display/400.css';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://champions-city-ochre.vercel.app';
const GTAG_ID = process.env.NEXT_PUBLIC_GTAG_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: '광주 챔피언스시티 1차 | 관심고객 등록',
  description:
    '광주 북구 임동 챔피언스시티 1차. 지하 3층~지상 49층 12개동, 총 3,216세대, 전용 84~214㎡. 사업개요·입지·커뮤니티·평면 안내와 관심고객 등록.',
  keywords: ['챔피언스시티', '챔피언스시티 1차', '광주 챔피언스시티', '올뉴챔피언스시티', '임동 챔피언스시티', 'ALL NEW CHAMPIONS CITY'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: '챔피언스시티 1차',
    title: '광주 챔피언스시티 1차 | 관심고객 등록',
    description: '지하 3층~지상 49층 12개동, 총 3,216세대. 광주 북구 임동 챔피언스시티 1차 안내.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: '챔피언스시티 1차 조감 CG' }],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#350B00',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        {GTAG_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GTAG_ID}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GTAG_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
