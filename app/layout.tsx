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
  themeColor: "#F7F6F2",
};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Naman Sharma — Software Developer",
  description:
    "Naman Sharma is a Software Developer at Acolyte Living building production-ready web applications, full-stack systems, and interactive digital experiences.",
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: "Naman Sharma — Software Developer",
    description:
      "Production-ready web applications, full-stack systems, and interactive digital experiences.",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: "Naman Sharma — The Engineer's Journal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naman Sharma — Software Developer",
    description:
      "Production-ready web applications, full-stack systems, and interactive digital experiences.",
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
      <body className="bg-ivory text-charcoal antialiased">
        <CursorDot />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
