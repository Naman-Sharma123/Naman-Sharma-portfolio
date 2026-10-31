import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorDot from "@/components/CursorDot";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Naman Sharma | Full Stack Developer",
  description:
    "Naman Sharma is a full stack developer building production web apps with React, Next.js, Node.js and PostgreSQL.",
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "Naman Sharma | Full Stack Developer",
    description:
      "Full stack developer building production web apps with React, Next.js, Node.js and PostgreSQL.",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: "Naman Sharma",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Naman Sharma | Full Stack Developer",
    description:
      "Full stack developer building production web apps with React, Next.js, Node.js and PostgreSQL.",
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

