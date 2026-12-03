import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import MobileStickyBar from "@/components/common/MobileStickyBar";
import { COMPANY_INFO } from "@/data/siteData";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#10243E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: {
    default:
      "ELA Moving Boston | Trusted Local & Long-Distance Movers in Greater Boston, MA",
    template: "%s | ELA Moving Boston",
  },
  description:
    "ELA Moving provides top-rated residential moving, commercial moving, full packing, climate-controlled storage, and piano moving services across Greater Boston, MA. Call 781-ELA-2203 for a free moving estimate.",
  keywords: [
    "Boston movers",
    "ELA Moving",
    "Greater Boston moving company",
    "residential movers Boston MA",
    "commercial office movers Boston",
    "packing services Boston",
    "piano movers Massachusetts",
    "Cambridge movers",
    "Newton movers",
    "Brookline moving company",
  ],
  authors: [{ name: COMPANY_INFO.name }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: COMPANY_INFO.siteUrl,
    siteName: COMPANY_INFO.legalName,
    title: "ELA Moving Boston | Professional Moving Services You Can Rely On",
    description:
      "Licensed & insured Greater Boston movers offering residential, commercial, packing, storage, and piano moving services. 5.0-star rated local crew. Call 781-ELA-2203.",
    images: [
      {
        url: "/images/hero-boston-truck.jpg",
        width: 1200,
        height: 630,
        alt: "ELA Moving Boston branded box truck parked on a Greater Boston residential street",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ELA Moving Boston | Trusted Movers in Greater Boston, MA",
    description:
      "Stress-free residential & commercial moving, packing, and storage in Greater Boston. Request a free quote today!",
    images: ["/images/hero-boston-truck.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${jakarta.variable} ${inter.variable} overflow-x-hidden`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#10243E] antialiased overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#F46B35] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 w-full overflow-x-clip">
          {children}
        </main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
