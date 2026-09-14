import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorDot from "@/components/CursorDot";

const siteUrl = "https://namansharma.dev";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Naman Sharma | Software Developer",
  description:
    "Software Developer specializing in full-stack and AI-integrated web applications using React, Next.js, Node.js and PostgreSQL.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Naman Sharma | Software Developer",
    description:
      "Software Developer specializing in full-stack and AI-integrated web applications using React, Next.js, Node.js and PostgreSQL.",
    url: siteUrl,
    siteName: "Naman Sharma",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naman Sharma | Software Developer",
    description:
      "Software Developer specializing in full-stack and AI-integrated web applications using React, Next.js, Node.js and PostgreSQL.",
    images: ["/opengraph-image"],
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
    <html lang="en">
      <body>
        <CursorDot />

        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}