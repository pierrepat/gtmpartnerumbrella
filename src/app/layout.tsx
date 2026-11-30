import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { BackToTop } from "@/components/back-to-top";
import { ChatWidget } from "@/components/chat-widget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Exclusive MVA Leads + AI Reactivation for Personal Injury Firms | GTM Partner",
    template: "%s | GTM Partner",
  },
  description:
    "Exclusive MVA leads that sign at 10 to 20%, plus PlaintiffPilot, our AI intake engine trained on personal injury, working every lead you've ever paid for. Reactivation included with your pilot. You pay nothing on an old lead until it signs.",
  metadataBase: new URL("https://plaintiffpilot.com"),
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "GTM Partner",
    url: "https://plaintiffpilot.com",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Exclusive MVA leads plus AI reactivation for personal injury firms" }],
    title: "Exclusive MVA Leads + AI Reactivation for Personal Injury Firms | GTM Partner",
    description:
      "Exclusive MVA leads that sign at 10 to 20%, plus PlaintiffPilot, our AI intake engine trained on personal injury, working every lead you've ever paid for. Reactivation included with your pilot. You pay nothing on an old lead until it signs.",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
    title: "Exclusive MVA Leads + AI Reactivation for Personal Injury Firms | GTM Partner",
    description:
      "Exclusive MVA leads that sign at 10 to 20%, plus PlaintiffPilot, our AI intake engine trained on personal injury, working every lead you've ever paid for. Reactivation included with your pilot. You pay nothing on an old lead until it signs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GTM Partner",
  url: "https://gtmpartner.ai",
  logo: "https://gtmpartner.ai/favicon.svg",
  description:
    "AI-native growth boutique for personal injury law firms. Exclusive MVA leads plus PlaintiffPilot, our own AI intake engine that reactivates old leads, answers new ones in seconds, and follows up until the case is signed. MVACompensation.com is our organic lead property.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "US",
  },
  subOrganization: [
    {
      "@type": "Organization",
      name: "PlaintiffPilot",
      url: "https://plaintiffpilot.com",
      description:
        "AI intake engine for personal injury law firms. Answers new leads in seconds, follows up for 30 days, and reactivates old leads in the firm's name. A subsidiary of GTM Partner LLC.",
      parentOrganization: { "@type": "Organization", name: "GTM Partner LLC", url: "https://gtmpartner.ai" },
    },
    {
      "@type": "Organization",
      name: "MVACompensation",
      url: "https://mvacompensation.com",
      description:
        "Bilingual consumer resource for US car accident victims. State and injury guides, settlement estimator, and free attorney matching. A subsidiary of GTM Partner LLC.",
      parentOrganization: { "@type": "Organization", name: "GTM Partner LLC", url: "https://gtmpartner.ai" },
    },
  ],
  sameAs: [
    "https://plaintiffpilot.com",
    "https://mvacompensation.com",
    "https://linkedin.com/in/pierrepatrouillard",
    "https://www.youtube.com/@gtmpartner",
  ],
  founder: {
    "@type": "Person",
    name: "Pierre Patrouillard",
    jobTitle: "CEO",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://www.youtube.com" />
        <link rel="preconnect" href="https://i.ytimg.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-surface text-text-primary">
        {/* Google tag (gtag.js), Google Ads AW-18250922700 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18250922700"
          strategy="afterInteractive"
        />
        <Script id="google-gtag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18250922700');`}
        </Script>
        <ChatWidget />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollReveal />
        <BackToTop />
      </body>
    </html>
  );
}
