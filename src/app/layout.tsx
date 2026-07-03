import type { Metadata } from "next";
import "./globals.css";

// TODO: replace with your real production domain once you have one connected in Vercel.
const siteUrl = "https://cyberguardians.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cyber Guardians — Software Development, Digital Marketing & Consultancy",
    template: "%s | Cyber Guardians",
  },
  description:
    "Cyber Guardians builds high-performance software, data-driven marketing systems, and strategic consultancy for founders and teams scaling globally.",
  keywords: [
    "software development agency",
    "digital marketing agency",
    "tech consultancy",
    "web development",
    "Cyber Guardians",
  ],
  authors: [{ name: "Cyber Guardians" }],
  openGraph: {
    title: "Cyber Guardians",
    description:
      "High-performance digital architecture for global scale — software development, digital marketing, and consultancy.",
    url: siteUrl,
    siteName: "Cyber Guardians",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyber Guardians",
    description:
      "High-performance digital architecture for global scale — software development, digital marketing, and consultancy.",
  },
  icons: {
    icon: "/favicon-light.svg",
    shortcut: "/favicon-light.svg",
    apple: "/favicon-light.svg",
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
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}