import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Noto_Sans_Bengali, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { siteConfig } from "@/config/site";
import { fetchContent } from "@/lib/server/content";
import { BRAND_NAME } from "@/lib/brand";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { TikTokPixel } from "@/components/analytics/TikTokPixel";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await fetchContent();
  const title = content.hero.hero_title?.title || "Your Personal SMS Gateway";
  const description = content.hero.hero_subtitle?.body || "Turn your Android phone into a personal SMS gateway.";
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: `${title} | ${BRAND_NAME}`, template: `%s | ${BRAND_NAME}` },
    description,
    alternates: { canonical: siteConfig.url },
    icons: {
      icon: [
        { url: "/branding/MessageLab-favicon-32.png", type: "image/png", sizes: "32x32" },
        { url: "/branding/MessageLab-favicon.png", type: "image/png", sizes: "64x64" },
      ],
      shortcut: [{ url: "/branding/MessageLab-favicon-32.png", type: "image/png", sizes: "32x32" }],
      apple: [{ url: "/branding/MessageLab-apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
    openGraph: { type: "website", locale: "en_US", siteName: BRAND_NAME, title, description, url: siteConfig.url, images: [{ url: "/branding/MessageLab-logo.png", width: 768, height: 768, alt: `${BRAND_NAME} official logo` }] },
    twitter: { card: "summary_large_image", title, description, images: ["/branding/MessageLab-logo.png"] },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${bengali.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-slate-50 text-slate-900">
        <GoogleAnalytics />
        <MetaPixel />
        <TikTokPixel />
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          toastOptions={{
            style: {
              borderRadius: "10px",
            },
          }}
        />
      </body>
    </html>
  );
}