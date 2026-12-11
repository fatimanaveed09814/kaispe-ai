import { Suspense } from "react";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import SiteHeader from "./section/Header";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTop from "@/components/ScrollToTop";
import favIcon from "../public/fav-icon.png";

const manrope = localFont({
  src: [
    { path: "../public/fonts/manrope-v23-latin-regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/manrope-v23-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/manrope-v23-latin-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../public/fonts/jetbrains-mono-v24-latin-regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/jetbrains-mono-v24-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/jetbrains-mono-v24-latin-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  title: "KAISPE.ai — Agentic AI Built on Microsoft AI",
  description:
    "KAISPE builds task-specific AI agents and custom Copilot solutions exclusively on Microsoft AI — from AI readiness assessment to governed, production-grade agents.",
  icons: {
    icon: [{ url: favIcon.src, type: "image/png" }],
    shortcut: "/fav-icon.png",
    apple: "/fav-icon.png",
  },
};

export const viewport = {
  themeColor: "#faf9f6",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
    >
      
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-J6JZJL5RCD"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-J6JZJL5RCD');
          `}
        </Script>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-J3D20P6HTM"
          strategy="afterInteractive"
        />
        <Script
          id="gtag-init-GJ3D20P6HTM"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-J3D20P6HTM');
            `,
          }}
          strategy="afterInteractive"
        />
        <Script
          id="gtag-conversion"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('event', 'conversion', {'send_to': 'AW-809046545/6ZOuCM3BnoIYEJGk5IED'});
            `,
          }}
        />
        <Suspense fallback={null}>
        <SiteHeader />
      </Suspense>
        <SmoothScroll>
          {children}
          <ScrollToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}