import Script from 'next/script';
import './globals.css';

const GTM_ID = 'GTM-MF3FHNL3';

export const metadata = {
  title: 'Cô Hai Phin Coffee — Một ly phin, một chuyện Việt',
  description: 'Khám phá cà phê Việt cùng Cô Hai Phin.',
  icons: { icon: '/assets/Logo_Do.svg' },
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
          `}
        </Script>
        <Script
          id="gtm-loader"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
