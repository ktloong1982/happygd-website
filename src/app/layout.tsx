import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_INFO } from "@/data/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.websiteUrl),
  title: {
    default: `${SITE_INFO.companyName} | ${SITE_INFO.positioning}`,
    template: `%s | ${SITE_INFO.companyName}`,
  },
  description:
    "HAPPYGD (Happygd Technology PLT) is a Malaysia-based technology solutions provider serving businesses in Malaysia and Singapore with Node.js & .NET backend development, PHP legacy system support, API integration, software maintenance, business automation, AI integration, and QA outsourcing.",
  keywords: [
    "Software Development Malaysia",
    "API Integration Malaysia",
    "Node.js Development",
    ".NET Development",
    "Software Maintenance",
    "Business Automation",
    "Technology Solutions Malaysia",
    "Happygd Technology PLT",
  ],
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: SITE_INFO.websiteUrl,
    siteName: SITE_INFO.companyName,
    title: `${SITE_INFO.companyName} | ${SITE_INFO.positioning}`,
    description: SITE_INFO.heroSupportingText,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
