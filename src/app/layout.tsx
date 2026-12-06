import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Orbitron } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { InitialLoader } from "@/components/animations/InitialLoader";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Murlidhar Ply & Hardware | Plywood & Hardware in Kapadwanj",
    template: "%s | Murlidhar Ply & Hardware",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.jpg",
  },
  description:
    "Explore plywood, laminates, furniture fittings and kitchen hardware at Murlidhar Ply & Hardware in Kapadwanj, Gujarat. View products and visit our showroom.",
  ...(gscVerification || bingVerification
    ? {
        verification: {
          ...(gscVerification ? { google: gscVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Murlidhar Ply & Hardware | Plywood & Hardware in Kapadwanj",
    description:
      "Explore plywood, laminates, furniture fittings and kitchen hardware at Murlidhar Ply & Hardware in Kapadwanj, Gujarat. View products and visit our showroom.",
    url: SITE_URL,
    type: "website",
    locale: "en_IN",
    siteName: "Murlidhar Ply & Hardware",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1600,
        height: 900,
        alt: "Murlidhar Ply & Hardware — Plywood, Laminates & Hardware in Kapadvanj",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Murlidhar Ply & Hardware | Plywood & Hardware in Kapadwanj",
    description:
      "Explore plywood, laminates, furniture fittings and kitchen hardware at Murlidhar Ply & Hardware in Kapadwanj, Gujarat. View products and visit our showroom.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} ${orbitron.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#ffffff] text-[#121317]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#121317] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#ffffff] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <LocalBusinessSchema />
        <SmoothScrollProvider>
          <InitialLoader />
          <ScrollProgress />
          <Navbar />
          <PageTransition>
            <main id="main-content" className="flex-1">
              {children}
            </main>
          </PageTransition>
          <Footer />
        </SmoothScrollProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
