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
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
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
