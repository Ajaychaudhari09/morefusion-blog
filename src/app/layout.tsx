import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import "./compact.css";
import "./edition-2027.css";
import "./service-polish.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";
import ServiceWorkerRegistration from "@/components/shared/ServiceWorkerRegistration";

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});
const publicSans = localFont({
  src: "./fonts/public-sans.woff2", weight: "400 600", variable: "--font-sans", display: "swap",
});
const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2", weight: "400 500", variable: "--font-mono", display: "swap", preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://morefusion.in"),
  applicationName: "MoreFusion",
  title: {
    default: "MoreFusion | Journal, Comics & Tools",
    template: "%s | MoreFusion",
  },
  description:
    "Free browser-native developer tools, calculators, code formatters, and practical technical guides for developers and digital creators.",
  keywords: [
    "Developer tools",
    "Free online utilities",
    "JSON Formatter",
    "Password Generator",
    "Web Calculators",
    "Technical Articles",
    "Next.js",
    "Software Engineering",
    "Client-Side Privacy",
  ],
  authors: [{ name: "MoreFusion Team" }],
  creator: "MoreFusion Team",
  publisher: "MoreFusion",
  category: "technology",
  manifest: "/site.webmanifest",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  openGraph: {
    title: "MoreFusion | Free Developer Tools & Technical Insights",
    description: "Free browser-native developer tools, calculators, code formatters, and practical technical guides.",
    siteName: "MoreFusion",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://morefusion.in/logo.png",
        width: 1024,
        height: 1024,
        alt: "MoreFusion - Developer Tools & Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MoreFusion | Free Developer Tools & Technical Insights",
    description: "Free browser-native developer tools, calculators, code formatters, and practical technical guides.",
    images: ["https://morefusion.in/logo.png"],
  },
  other: {
    "google-adsense-account": "ca-pub-2175549685919871",
    // GEO meta tags — helps search engines understand global reach
    "geo.region": "IN",
    "geo.country": "India",
    distribution: "global",
    coverage: "Worldwide",
    rating: "general",
    "revisit-after": "3 days",
    language: "English",
    target: "all",
  },
};

export const viewport: Viewport = {
  themeColor: "#ECF4FC",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${publicSans.variable} ${jetbrainsMono.variable} font-sans`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try { const theme = localStorage.getItem("morefusion-theme"); if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme; } catch {}' }} />
        {/* hreflang for international SEO */}
        {/* DNS prefetch for performance */}
        {/* Preconnect for critical third parties */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://plus.unsplash.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.pexels.com" crossOrigin="anonymous" />
      </head>
      <body
        className="bg-background-primary text-text-primary antialiased selection:bg-primary/20 selection:text-primary"
        suppressHydrationWarning
      >
        {/* JSON-LD Structured Data — WebSite + Organization */}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "MoreFusion",
              url: "https://morefusion.in",
              inLanguage: "en-US",
              description:
                "Explore the latest in AI tools, automated workflows, productivity hacks, and modern coding practices.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate:
                    "https://morefusion.in/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
              publisher: {
                "@type": "Organization",
                name: "MoreFusion",
                url: "https://morefusion.in",
                logo: {
                  "@type": "ImageObject",
                  url: "https://morefusion.in/logo.png",
                  width: 1024,
                  height: 1024,
                },
                sameAs: ["https://morefusion.in/about"],
              },
            }),
          }}
        />
        <ServiceWorkerRegistration />
        {process.env.NEXT_PUBLIC_ENABLE_ADS === "1" && (
          <Script
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2175549685919871"
            strategy="lazyOnload"
            crossOrigin="anonymous"
          />
        )}
        {process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "1" && (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-Q0VJWXHFLM"
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-Q0VJWXHFLM', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:font-bold"
        >
          Skip to main content
        </a>
        <Navbar />
        <div id="main-content">{children}</div>
        <Footer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
