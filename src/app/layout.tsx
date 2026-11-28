import type { Metadata, Viewport } from "next";
import { Montserrat, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import { COMPANY_INFO } from "@/data/siteData";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B2239",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: {
    default: "ELA Moving Boston | Trusted Local & Long-Distance Movers in Greater Boston, MA",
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
        url: "/imgaes/hero-boston-truck.jpg",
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
    images: ["/imgaes/hero-boston-truck.jpg"],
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
      className={`${montserrat.variable} ${inter.variable} overflow-x-hidden`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0B2239] antialiased overflow-x-hidden">
        <Navbar />
        <main className="flex-1 w-full overflow-x-clip">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
