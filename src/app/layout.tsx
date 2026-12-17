import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ToastProvider } from "@/components/Toast";
import { SITE } from "@/lib/site";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"] });
const body = Inter({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Khushi Templates – Free CapCut & VN Editing Templates",
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  keywords: ["CapCut templates", "VN templates", "video editing", "aesthetic edits", "beat sync", "Khushi Templates"],
  authors: [{ name: "Khushi Templates" }],
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: "Khushi Templates",
    title: "Khushi Templates – Free CapCut & VN Editing Templates",
    description: SITE.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Khushi Templates" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khushi Templates – Free CapCut & VN Editing Templates",
    description: SITE.description,
  },
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-[#09090F] text-white antialiased">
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
              description: SITE.description,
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
