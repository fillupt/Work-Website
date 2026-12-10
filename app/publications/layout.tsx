import type { Metadata } from "next";
import { buildAbsoluteUrl, getSiteUrl } from "../lib/site";
import { publications } from "../data/publications";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Peer-reviewed journal articles, clinical guidelines, workforce reports, and media outputs by Associate Professor Philip Turnbull across optometry, vision science, myopia, eye tracking, VR, and AI.",
  alternates: {
    canonical: '/publications/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_NZ',
    siteName: 'Associate Professor Philip Turnbull',
    title: "Publications | Associate Professor Philip Turnbull",
    description:
      "Peer-reviewed journal articles, clinical guidelines, workforce reports, and media outputs by Associate Professor Philip Turnbull across optometry, vision science, myopia, eye tracking, VR, and AI.",
    url: buildAbsoluteUrl('/publications/'),
    images: [
      {
        url: buildAbsoluteUrl('/opengraph-image'),
        width: 1200,
        height: 630,
        alt: 'Publications by Associate Professor Philip Turnbull',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Publications | Associate Professor Philip Turnbull",
    description:
      "Peer-reviewed journal articles, clinical guidelines, workforce reports, and media outputs by Associate Professor Philip Turnbull across optometry, vision science, myopia, eye tracking, VR, and AI.",
    images: [buildAbsoluteUrl('/twitter-image')],
  },
};

export default function PublicationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteUrl = getSiteUrl();
  const publicationsSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': buildAbsoluteUrl('/publications/'),
    url: buildAbsoluteUrl('/publications/'),
    name: 'Publications — Associate Professor Philip Turnbull',
    description:
      'Complete bibliography of journal articles, clinical guidelines, policy briefings, and media outputs by Associate Professor Philip Turnbull.',
    inLanguage: 'en-NZ',
    isPartOf: {
      '@id': `${siteUrl}/#website`,
    },
    about: {
      '@id': `${siteUrl}/#person`,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: publications.length,
      itemListElement: publications.map((pub, index) => {
        const workUrl = pub.doi
          ? `https://doi.org/${pub.doi}`
          : pub.url && !pub.url.includes('scholar.google')
          ? pub.url
          : undefined;
        const schemaType =
          pub.type === 'journal'
            ? 'ScholarlyArticle'
            : pub.type === 'report' || pub.type === 'guideline'
            ? 'Report'
            : 'NewsArticle';

        return {
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': schemaType,
            headline: pub.title,
            name: pub.title,
            datePublished: String(pub.year),
            author: pub.authors.map((name) => ({
              '@type': /study group|consortium/i.test(name) ? 'Organization' : 'Person',
              name,
            })),
            ...(pub.journal
              ? {
                  isPartOf: {
                    '@type': 'Periodical',
                    name: pub.journal,
                  },
                }
              : {}),
            ...(pub.doi ? { identifier: `https://doi.org/${pub.doi}`, sameAs: `https://doi.org/${pub.doi}` } : {}),
            ...(workUrl ? { url: workUrl } : {}),
            ...(pub.summary ? { description: pub.summary } : {}),
            ...(pub.keywords?.length ? { keywords: pub.keywords.join(', ') } : {}),
          },
        };
      }),
    },
  };

  return (
    <>
      <script
        id="publications-ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(publicationsSchema),
        }}
      />
      {children}
    </>
  );
}
