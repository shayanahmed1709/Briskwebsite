import type { Metadata } from "next";
import { headers } from "next/headers";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import MetaPixel from "@/components/MetaPixel";
import ReactLenis from "lenis/react";
import { contactDetails } from "@/data/siteContent";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://briskcyber.com"),
  title: {
    default: "BRISK — Cybersecurity + Digital Products",
    template: "%s | BRISK",
  },
  description:
    "BRISK delivers AI-powered cybersecurity and custom digital products so businesses stay protected, operate smarter, and build faster.",
  icons: {
    icon: "/favicon.svg",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BRISK",
  url: "https://briskcyber.com",
  logo: "https://briskcyber.com/logo/logo-primary-transparent-dark.svg",
  description:
    "BRISK delivers cybersecurity services and secure digital product development.",
  email: contactDetails.email,
  telephone: contactDetails.phoneHref,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
  knowsAbout: [
    "Cybersecurity",
    "Managed security operations",
    "Threat intelligence",
    "Digital product development",
    "Business automation",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en">
      <head>
        {/* Google Fonts — Space Grotesk (headings) + Inter (body/nav/labels) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="font-body bg-[#050810] text-white antialiased">
        <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
          <Nav />
          {children}
          <Footer />
          <CookieBanner />
          <MetaPixel />
        </ReactLenis>
      </body>
    </html>
  );
}
