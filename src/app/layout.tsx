import GoogleAnalytics from "@/components/Analytics/GoogleAnalytics";
import { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../styles/index.css";
import { Providers } from "./providers";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://nativetechnology.africa";
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Native Technology",
  url: siteUrl,
  logo: `${siteUrl}/images/logo/native-technology-light.png`,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Native Technology | Enterprise Software, Mobile Apps & Cloud",
    template: "%s | Native Technology",
  },
  description:
    "Native Technology engineers custom web platforms, mobile apps, business systems, and cloud infrastructure for modern African enterprises.",
  applicationName: "Native Technology",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Native Technology",
    title: "Native Technology | Enterprise Software, Mobile Apps & Cloud",
    description:
      "Custom software engineering, mobile applications, POS & business automation, and 24/7 cloud infrastructure for African enterprises.",
    images: [
      {
        url: "/images/logo/native-technology-light.png",
        alt: "Native Technology",
      },
      { url: "/icon.png", alt: "Native Technology logo" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Native Technology | Enterprise Software, Mobile Apps & Cloud",
    description:
      "Custom software engineering, mobile applications, POS & business automation, and 24/7 cloud infrastructure.",
    images: ["/images/logo/native-technology-light.png"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      data-scroll-behavior="smooth"
      className={plusJakartaSans.variable}
    >
      <body
        className={`bg-[#f5f7fa] text-[#0b192c] antialiased selection:bg-[#02666d]/15 selection:text-[#02666d] ${plusJakartaSans.className}`}
      >
        <Providers>
          {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
          />
          {children}
        </Providers>
      </body>
    </html>
  );
}
