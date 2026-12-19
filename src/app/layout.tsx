
import type { Metadata } from "next";
import Script from "next/script";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ToastProvider } from "@/components/Toast";
import { SITE } from "@/lib/site";

const GA_ID = "G-HXZ8L5DKWZ";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: "Khushi Templates – Free CapCut & VN Templates",
    template: "%s | Khushi Templates",
  },

  description:
    "Discover free CapCut and VN video editing templates. Explore trending reels templates, aesthetic edits, beat sync transitions and creative video editing ideas with Khushi Templates.",

  applicationName: "Khushi Templates",

  verification: {
    google: "WoNCT879h9lf-U32AEhJU3QwS9EJEgW7EMNX5RL_TZg",
  },

  keywords: [
    "Free CapCut templates",
    "Free VN templates",
    "CapCut templates download",
    "VN video editing templates",
    "Trending reels templates",
    "Aesthetic video editing",
    "Beat sync templates",
    "Instagram reels templates",
    "Video editing templates",
    "Khushi Templates",
  ],

  authors: [{ name: "Khushi Templates" }],
  creator: "Khushi Templates",
  publisher: "Khushi Templates",

  alternates: {
    canonical: SITE.url,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: "Khushi Templates",
    title: "Khushi Templates – Free CapCut & VN Templates",
    description:
      "Explore free CapCut and VN templates, trending reels edits, aesthetic transitions and creative video editing inspiration.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Khushi Templates – Free Video Editing Templates",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Khushi Templates – Free CapCut & VN Templates",
    description:
      "Discover free CapCut and VN editing templates for creative reels and videos.",
    images: ["/og.jpg"],
  },

  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-[#09090F] text-white antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        <ToastProvider>
          <Navbar />
          <div className="pt-[72px]">{children}</div>
          <Footer />
        </ToastProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Khushi Templates",
              url: SITE.url,
              description:
                "Free CapCut and VN video editing templates.",
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE.url}/explore?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
