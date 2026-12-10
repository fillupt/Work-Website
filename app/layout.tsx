import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import OpticalEffects from "./components/OpticalEffects";
import PageCanvas from "./components/PageCanvas";
import { ThemeProvider } from "./providers/ThemeProvider";
import { DesignProvider } from "./providers/DesignProvider";
import { buildAbsoluteUrl, getSiteUrl } from "./lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Associate Professor Philip Turnbull - Optometry and Vision Science",
    template: "%s | Associate Professor Philip Turnbull",
  },
  description:
    "Associate Professor Philip Turnbull at the School of Optometry and Vision Science, University of Auckland. Research in virtual reality, eye tracking, AI in optometry, myopia, TBI, eye care equity, and forensic optometry.",
  keywords: [
    "Philip Turnbull",
    "Optometry",
    "Vision Science",
    "University of Auckland",
    "Virtual Patient",
    "Focal Practice",
    "Virtual Eyes Lab",
    "Eye Tracking",
    "Virtual Reality in Healthcare",
    "AI in Optometry",
    "Myopia Control",
    "Traumatic Brain Injury",
    "Dry Eye",
    "Forensic Optometry",
    "Expert Witness Optometry",
    "Aotearoa New Zealand",
  ],
  authors: [{ name: "Philip Turnbull", url: getSiteUrl() }],
  creator: "Philip Turnbull",
  publisher: "Philip Turnbull",
  category: "Education & Healthcare Research",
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
    description:
      "Associate Professor at the School of Optometry and Vision Science, University of Auckland, specialising in virtual reality, eye tracking, AI in optometry, clinical standards, and eye care equity.",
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
    description:
      "Associate Professor at the School of Optometry and Vision Science, University of Auckland, specialising in virtual reality, eye tracking, AI in optometry, clinical standards, and eye care equity.",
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
  const siteUrl = getSiteUrl();
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: 'Philip Turnbull',
        alternateName: ['Philip R. K. Turnbull', 'Philip RK Turnbull', 'Phil Turnbull'],
        honorificPrefix: 'Associate Professor',
        honorificSuffix: 'PhD, B Optom (Hons)',
        jobTitle: 'Associate Professor in Optometry',
        description:
          'Optometrist, vision scientist, and educator at the School of Optometry and Vision Science, University of Auckland—studying how vision works and building the tech, training, and policy to care for it.',
        url: siteUrl,
        image: buildAbsoluteUrl('/images/profile-photo.jpg'),
        email: 'mailto:p.turnbull@auckland.ac.nz',
        telephone: '+64-9-373-7599',
        worksFor: {
          '@type': 'EducationalOrganization',
          name: 'School of Optometry and Vision Science, University of Auckland',
          url: 'https://www.auckland.ac.nz/',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '85 Park Road, Grafton',
            addressLocality: 'Auckland',
            postalCode: '1023',
            addressCountry: 'NZ',
          },
        },
        affiliation: {
          '@type': 'CollegeOrUniversity',
          name: 'University of Auckland',
          url: 'https://www.auckland.ac.nz/',
        },
        knowsAbout: [
          'Optometry',
          'Vision Science',
          'Virtual Reality in Healthcare',
          'Virtual Patient Simulation',
          'Optometry Practice Simulation',
          'Eye Tracking',
          'Artificial Intelligence in Optometry',
          'Myopia Control',
          'Traumatic Brain Injury and Oculomotor Function',
          'Ocular Surface and Dry Eye',
          'Public Health and Eye Care Equity',
          'Forensic Optometry',
          'Optometry Scope of Practice and Health Policy',
        ],
        sameAs: [
          'https://orcid.org/0000-0002-9892-2964',
          'https://profiles.auckland.ac.nz/p-turnbull/about',
          'https://github.com/fillupt',
          'https://virtualpatient.co.nz',
          'https://focalpractice.netlify.app/',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Associate Professor Philip Turnbull',
        description:
          'Academic profile, research themes, postgraduate supervision, advisory services, and research outputs of Associate Professor Philip Turnbull.',
        inLanguage: 'en-NZ',
        author: {
          '@id': `${siteUrl}/#person`,
        },
      },
    ],
  };

  return (
    <html
      lang="en-NZ"
      data-layout="editorial"
      className={`${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var stored = localStorage.getItem('color-scheme');
                var savedLens = localStorage.getItem('lens');
                var legacyTheme = localStorage.getItem('theme');
                var override = null;
                if (stored === 'light' || stored === 'dark') {
                  override = stored;
                } else if (savedLens === '2') {
                  override = 'dark';
                } else if (savedLens === '1') {
                  override = 'light';
                } else if (legacyTheme === 'dark' || legacyTheme === 'light') {
                  override = legacyTheme;
                }
                var metaVal = override || 'light dark';
                var meta = document.querySelector('meta[name="color-scheme"]');
                if (!meta) {
                  meta = document.createElement('meta');
                  meta.name = 'color-scheme';
                  document.head.appendChild(meta);
                }
                meta.content = metaVal;
                var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                var isDark = override ? override === 'dark' : prefersDark;
                document.documentElement.setAttribute('data-lens', isDark ? '2' : '1');
                document.documentElement.classList.toggle('dark', isDark);
                document.documentElement.style.colorScheme = metaVal;
                var savedLayout = localStorage.getItem('layout-mode');
                document.documentElement.setAttribute(
                  'data-layout',
                  savedLayout === 'tiles' ? 'tiles' : 'editorial'
                );
              } catch (e) {
                document.documentElement.setAttribute('data-layout', 'editorial');
              }
            `,
          }}
        />
        <script
          id="site-ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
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
