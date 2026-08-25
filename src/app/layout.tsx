import type { Metadata } from "next";
import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CookieConsent } from "@/components/cookie-consent";
import { FloatingCtas, StickyBanner } from "@/components/floating-ctas";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/json-ld";
import { ChatPlaceholder } from "@/components/chat-placeholder";
import { site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "WebToGrowth | Premium Websites, Apps & Software that Convert",
    template: "%s | WebToGrowth",
  },
  description: site.description,
  keywords: [
    "website development agency India",
    "salon website",
    "hospital website",
    "ecommerce development",
    "SaaS development",
    "SEO agency Bengaluru",
  ],
  authors: [{ name: "WebToGrowth" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "WebToGrowth — Digital products that pay for themselves",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "WebToGrowth",
    description: site.description,
    creator: site.twitter,
  },
  robots: { index: true, follow: true },
  alternates: { canonical: site.url },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "replace-with-search-console-token",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('wtg-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`,
              }}
            />
          </>
        ) : null}
        {process.env.NEXT_PUBLIC_PIXEL_ID ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${process.env.NEXT_PUBLIC_PIXEL_ID}');fbq('track','PageView');`,
            }}
          />
        ) : null}
      </head>
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <ThemeProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <JsonLd />
          <Header />
          <StickyBanner />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingCtas />
          <ChatPlaceholder />
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
