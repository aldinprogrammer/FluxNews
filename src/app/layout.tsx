import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AnalyticsTracker from "@/components/layout/AnalyticsTracker";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://flux.ruangmaju.net'),
  title: {
    default: "Flux News - Lebih Dari Sekadar Berita",
    template: "%s | Flux News"
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  description: "Flux News menyajikan berita jurnalisme independen, mendalam, dan terkini untuk mencerahkan wawasan pembaca modern di era digital.",
  keywords: ["Berita terkini", "Jurnalisme", "Flux News", "Berita Indonesia", "Artikel opini"],
  authors: [{ name: "Redaksi Flux News" }],
  creator: "Flux News",
  publisher: "Flux Media",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://flux.ruangmaju.net",
    title: "Flux News - Lebih Dari Sekadar Berita",
    description: "Flux News menyajikan berita jurnalisme independen, mendalam, dan terkini untuk mencerahkan wawasan pembaca modern di era digital.",
    siteName: "Flux News",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flux News - Lebih Dari Sekadar Berita",
    description: "Jurnalisme cerdas untuk pembaca modern.",
  },
  alternates: {
    types: {
      'application/rss+xml': 'https://flux.ruangmaju.net/feed.xml',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://flux.ruangmaju.net/#website",
        "url": "https://flux.ruangmaju.net/",
        "name": "Flux News",
        "description": "Berita terkini, mendalam, dan independen.",
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://flux.ruangmaju.net/?search={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://flux.ruangmaju.net/#organization",
        "name": "Flux News",
        "url": "https://flux.ruangmaju.net/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://flux.ruangmaju.net/logo.png"
        }
      }
    ]
  };

  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AnalyticsTracker />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script id="monetag-global" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='11108374',s.src='https://al5sm.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
      </body>
    </html>
  );
}
