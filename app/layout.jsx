import Script from 'next/script';
import './globals.css';

const GA_ID = 'G-Z4P9GCR7H4';

const TITLE = 'Cô Hai Phin Coffee — Một ly phin, một chuyện Việt';
const DESCRIPTION = 'Khám phá cà phê Việt cùng Cô Hai Phin.';
const SHARE_IMAGE = '/assets/lon-sua-da.jpg';

export const metadata = {
  metadataBase: new URL('https://cohaiphin.com'),
  title: TITLE,
  description: DESCRIPTION,
  icons: { icon: '/assets/Logo_Do.svg' },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Cô Hai Phin Coffee',
    locale: 'vi_VN',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: SHARE_IMAGE, width: 1536, height: 1024, alt: 'Cô Hai Phin Coffee' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export const viewport = { themeColor: '#2d1b15' };

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        {children}
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
        <Script
          id="ga4-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
