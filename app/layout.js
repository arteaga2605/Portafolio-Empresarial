import { Inter } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'TechSolutions Pro - Transformación Digital Empresarial',
  description: 'Empresa líder en soluciones tecnológicas, desarrollo de software, consultoría digital y transformación empresarial.',
  keywords: 'desarrollo web, software empresarial, consultoría digital, transformación digital, react, node.js',
  authors: [{ name: 'TechSolutions Pro' }],
  creator: 'TechSolutions Pro',
  publisher: 'TechSolutions Pro',
  robots: 'index, follow',
  openGraph: {
    title: 'TechSolutions Pro - Transformación Digital Empresarial',
    description: 'Empresa líder en soluciones tecnológicas y desarrollo de software.',
    url: 'https://techsolutionspro.com',
    siteName: 'TechSolutions Pro',
    images: [
      {
        url: 'https://techsolutionspro.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TechSolutions Pro',
      },
    ],
    locale: 'es_MX',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechSolutions Pro - Transformación Digital Empresarial',
    description: 'Empresa líder en soluciones tecnológicas y desarrollo de software.',
    creator: '@techsolutionspro',
    images: ['https://techsolutionspro.com/twitter-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
        
        {/* Preload fonts */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          as="style"
        />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'TechSolutions Pro',
              url: 'https://techsolutionspro.com',
              logo: 'https://techsolutionspro.com/logo.png',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+1-555-123-4567',
                contactType: 'customer service',
                areaServed: 'MX',
                availableLanguage: 'Spanish'
              },
              sameAs: [
                'https://www.facebook.com/techsolutionspro',
                'https://twitter.com/techsolutionspro',
                'https://www.linkedin.com/company/techsolutionspro',
                'https://github.com/techsolutionspro'
              ]
            })
          }}
        />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}