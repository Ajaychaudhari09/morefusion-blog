import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL('https://morefusion.in'),
  title: {
    default: "MoreFusion | Advanced AI & Tech Blog",
    template: "%s | MoreFusion"
  },
  description: "Explore the latest in AI tools, automated workflows, productivity hacks, and modern coding practices. A high-performance blog-first experience.",
  keywords: ["AI tools", "Workflows", "Productivity", "Automation", "Coding", "Technology blogs", "Next.js", "Modern UI", "Web Dev", "Fitness Tech", "Pop Culture"],
  authors: [{ name: "MoreFusion Team" }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
  },
  openGraph: {
    title: "MoreFusion | Advanced AI & Tech Blog",
    description: "Discover futuristic insights on AI tools, workflows, and modern technology.",
    url: "https://morefusion.in",
    siteName: "MoreFusion",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "MoreFusion | Advanced AI & Tech Blog",
    description: "Discover futuristic insights on AI tools, workflows, and modern technology.",
    images: ["/logo.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className="font-sans">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;900&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://plus.unsplash.com" />
        <link rel="preconnect" href="https://images.pexels.com" />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "MoreFusion",
              "url": "https://morefusion.in",
              "description": "Explore the latest in AI tools, automated workflows, productivity hacks, and modern coding practices.",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://morefusion.in/search?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              },
              "publisher": {
                "@type": "Organization",
                "name": "MoreFusion",
                "url": "https://morefusion.in",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://morefusion.in/logo.png"
                }
              }
            })
          }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-Q0VJWXHFLM`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Q0VJWXHFLM');
          `}
        </Script>
      </head>
      <body className="font-sans bg-background-primary text-text-primary antialiased selection:bg-primary/20 selection:text-primary" suppressHydrationWarning>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
