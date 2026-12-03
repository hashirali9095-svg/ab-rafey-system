import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { COMPANY } from "@/lib/constants";
import { CookieBanner } from "@/components/CookieBanner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: `${COMPANY.name} - Custom Software & IT Services`,
  description: `${COMPANY.name} is a registered IT and software development company based in Islamabad, Pakistan (SECP CUIN 0359741, FBR NTN K337955-5). We provide custom software development, IT consultancy, system analysis, QA testing, IT outsourcing, and computer sciences R&D.`,
  metadataBase: new URL("https://www.abrafeysystem.qd.je"),
  openGraph: {
    title: `${COMPANY.name} - Custom Software & IT Services`,
    description: `${COMPANY.name} is a registered IT and software development company based in Islamabad, Pakistan.`,
    type: "website",
    locale: "en_PK",
    siteName: COMPANY.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: COMPANY.name }],
  },
  icons: { icon: "/favicon.svg" },
  twitter: {
    card: "summary",
    title: `${COMPANY.name} - Custom Software & IT Services`,
    description: "Registered IT and software development company in Islamabad, Pakistan.",
    images: ["/og-image.png"],
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`font-sans min-h-screen flex flex-col ${inter.variable}`}>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
