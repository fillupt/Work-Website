import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import OpticalEffects from "./components/OpticalEffects";
import PageCanvas from "./components/PageCanvas";
import { ThemeProvider } from "./providers/ThemeProvider";
import { DesignProvider } from "./providers/DesignProvider";
import { buildAbsoluteUrl, getSiteUrl } from "./lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Associate Professor Philip Turnbull - Optometry and Vision Science",
  description: "Associate Professor at the School of Optometry and Vision Science, University of Auckland, specialising in virtual patients, eye tracking, and digital health innovation.",
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: "Associate Professor Philip Turnbull - Optometry and Vision Science",
    description: "Associate Professor at the School of Optometry and Vision Science, University of Auckland, specialising in virtual patients, eye tracking, and digital health innovation.",
    type: 'website',
    locale: 'en_NZ',
    url: '/',
    siteName: 'Associate Professor Philip Turnbull',
    images: [
      {
        url: buildAbsoluteUrl('/opengraph-image'),
        width: 1200,
        height: 630,
        alt: 'Associate Professor Philip Turnbull - Optometry and Vision Science',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Associate Professor Philip Turnbull - Optometry and Vision Science",
    description: "Associate Professor at the School of Optometry and Vision Science, University of Auckland, specialising in virtual patients, eye tracking, and digital health innovation.",
    images: [buildAbsoluteUrl('/twitter-image')],
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Philip Turnbull',
    jobTitle: 'Associate Professor in Optometry',
    url: getSiteUrl(),
    image: buildAbsoluteUrl('/images/profile-photo.jpg'),
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Auckland',
      url: 'https://www.auckland.ac.nz/',
    },
    sameAs: [
      'https://orcid.org/0000-0002-9892-2964',
      'https://profiles.auckland.ac.nz/p-turnbull/about',
    ],
  };

  return (
    <html
      lang="en-NZ"
      data-lens="1"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var savedLens = localStorage.getItem('lens');
                var legacyTheme = localStorage.getItem('theme');
                var lens = '1';
                if (savedLens === '1' || savedLens === '2') {
                  lens = savedLens;
                } else if (legacyTheme === 'dark') {
                  lens = '2';
                } else if (legacyTheme === 'light') {
                  lens = '1';
                } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                  lens = '2';
                }
                document.documentElement.setAttribute('data-lens', lens);
                if (lens === '2') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.style.colorScheme = 'light';
                }
              } catch (e) {
                document.documentElement.setAttribute('data-lens', '1');
              }
            `,
          }}
        />
        <Script
          id="person-ld-json"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9Z0W4ZSKZD"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9Z0W4ZSKZD');
            `,
          }}
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <ThemeProvider>
          <DesignProvider>
            <OpticalEffects />
            <Header />
            <PageCanvas>{children}</PageCanvas>
            <Footer />
          </DesignProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
