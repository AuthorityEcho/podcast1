import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "Authority Echo AI Twin System";
const siteUrl = "https://authorityecho.feedback";
const siteDescription =
  "A done-for-you, AI-powered podcast system that builds authority, reach, and trust for US-based coaches, consultants, and small agencies—without them recording a single episode.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Authority Echo AI Twin System",
  },
  description: siteDescription,
  keywords: [
    "done for you AI podcast",
    "AI podcast for coaches and consultants",
    "AI podcast for local businesses",
    "authority building podcast service",
    "AI content marketing",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: siteName,
    description: siteDescription,
    siteName,
  },
  alternates: {
    canonical: siteUrl,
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
    <html lang="en-US">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}