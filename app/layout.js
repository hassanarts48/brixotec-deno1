import { Space_Grotesk, Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  weight: ['300', '400', '500', '600', '700']
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700']
})

export const metadata = {
  title: 'Brixotec - Premium Software Development Agency',
  description: 'We build digital experiences that grow dreams. Premium software development, AI automation, and digital transformation.',
  keywords: 'software development, web development, mobile apps, AI automation, SaaS development, UI/UX design',
  authors: [{ name: 'Brixotec' }],
  icons: {
    icon: '/favicon.png',           // ← Changed to .png
    shortcut: '/favicon.png',       // ← Changed to .png
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Brixotec - Premium Software Development Agency',
    description: 'We build digital experiences that grow dreams.',
    type: 'website',
    locale: 'en_US',
    url: 'https://brixotec.com',
    siteName: 'Brixotec',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brixotec - Premium Software Development Agency',
    description: 'We build digital experiences that grow dreams.',
  },
  verification: {
    other: {
      'facebook-domain-verification': ['e5gimy1xpyn1ymcy4ya6mh5aligjqy'],
      'trustpilot-one-time-domain-verification-id': ['24c1b14c-9b34-4bc4-a7e1-5c0eca6430e5'],
    },
  },
}

import MainLayout from '../components/MainLayout'

export default function RootLayout({ children }) {
  return (
   <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
  <Script id="gtm" strategy="afterInteractive">
    {`
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-TR8KVDRK');
    `}
  </Script>

  <body className="font-inter bg-primary-bg text-text-primary">
    {/* Google Tag Manager (noscript) */}
    <noscript>
      <iframe
        src="https://www.googletagmanager.com/ns.html?id=GTM-TR8KVDRK"
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>

    <MainLayout>
      {children}
    </MainLayout>
  </body>
</html>
  )
}