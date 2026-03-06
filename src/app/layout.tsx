import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";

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
    default: "ResumeForge — Free Resume Builder, Templates & Examples",
    template: "%s | ResumeForge",
  },
  description:
    "Build professional resumes for free with ResumeForge. 500+ templates, 300+ job-specific examples, ATS checker, cover letter builder, and career guides — no sign-up required.",
  keywords: [
    "resume builder",
    "resume templates",
    "resume examples",
    "free resume builder",
    "resume maker",
    "ATS resume",
    "cover letter builder",
    "resume format",
    "professional resume",
    "cv builder",
  ],
  authors: [{ name: "ResumeForge" }],
  creator: "ResumeForge",
  metadataBase: new URL("https://resumeforge.site"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://resumeforge.site",
    siteName: "ResumeForge",
    title: "ResumeForge — Free Resume Builder, Templates & Examples",
    description:
      "Build professional resumes for free. 500+ templates, ATS checker, and career guides.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ResumeForge — Free Resume Builder, Templates & Examples",
    description:
      "Build professional resumes for free. 500+ templates, ATS checker, and career guides.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-9587370950538764" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9587370950538764"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
