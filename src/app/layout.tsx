import type { Metadata, Viewport } from "next";
import { Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/siteData";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

const LIVE_SITE_URL = "https://acharya-kapil-sharma-vdj2.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#380205",
};

export const metadata: Metadata = {
  metadataBase: new URL(LIVE_SITE_URL),
  title: {
    default: `${siteConfig.name.hi} | माँ बगलामुखी पूजा एवं वैदिक हवन — नलखेड़ा`,
    template: `%s | ${siteConfig.name.hi}`,
  },
  description:
    "आचार्य कपिल शर्मा जी द्वारा माँ बगलामुखी मंदिर, नलखेड़ा (आगर मालवा, मध्य प्रदेश) में शास्त्रोक्त पूजा, सामान्य-विशेष-महाहवन एवं 108 जड़ी-बूटी हवन सेवाएं।",
  keywords: [
    "Acharya Kapil Sharma",
    "Baglamukhi Mandir Nalkheda",
    "Baglamukhi Puja Nalkheda",
    "Lal Mirch Havan Nalkheda",
    "Vedic Havan Madhya Pradesh",
    "बगलामुखी मंदिर नलखेड़ा",
    "आचार्य कपिल शर्मा",
  ],
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: `${siteConfig.name.hi} | माँ बगलामुखी वैदिक सेवा`,
    description:
      "बगलामुखी मंदिर, नलखेड़ा में वैदिक हवन, संकल्प एवं पूजा सेवाओं की संपूर्ण जानकारी।",
    url: LIVE_SITE_URL,
    siteName: siteConfig.name.en,
    images: [
      {
        url: `${LIVE_SITE_URL}/images/logo.png`,
        width: 512,
        height: 512,
        alt: "Acharya Kapil Sharma Logo",
      },
      {
        url: `${LIVE_SITE_URL}/images/baglamukhi3.jpg`,
        width: 1200,
        height: 630,
        alt: "Maa Baglamukhi Mandir Nalkheda",
      },
    ],
    locale: "hi_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name.hi} | माँ बगलामुखी वैदिक सेवा`,
    description:
      "बगलामुखी मंदिर, नलखेड़ा में वैदिक हवन, संकल्प एवं पूजा सेवाओं की संपूर्ण जानकारी।",
    images: [`${LIVE_SITE_URL}/images/logo.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name.en,
  alternateName: siteConfig.name.hi,
  url: LIVE_SITE_URL,
  telephone: `+91${siteConfig.phone}`,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nalkheda",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${notoDevanagari.variable}`}
    >
      <body className="min-h-screen w-full max-w-full overflow-x-clip bg-[#FFF8E7] text-[#2b1810] font-sans antialiased selection:bg-[#F3C653] selection:text-[#380205]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <div className="flex min-h-screen flex-col w-full max-w-full overflow-x-clip">
            <Navbar />
            <div className="flex-1 w-full max-w-full">{children}</div>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}