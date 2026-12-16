import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StorageProvider } from "@/components/layout/StorageProvider";
import { MobileBottomBar, TopNav } from "@/components/layout/SiteNav";
import { ServiceWorkerRegister } from "@/components/layout/ServiceWorkerRegister";
import { EmblemSprite } from "@/components/ui/Emblems";
import { SearchDialog } from "@/components/search/SearchDialog";
import { getSearchIndex } from "@/content/queries";

const barlow = localFont({
  src: [
    {
      path: "../fonts/barlow-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/barlow-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/barlow-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = localFont({
  src: [
    {
      path: "../fonts/barlow-condensed-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const sourceSerif = localFont({
  src: [
    {
      path: "../fonts/source-serif-4-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/source-serif-4-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/source-serif-4-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Waymark",
  description:
    "Ordered learning trails with written quick notes, proof-of-skill tasks, and a clear next step.",
  openGraph: {
    title: "Waymark",
    description:
      "Ordered learning trails with written quick notes, proof-of-skill tasks, and a clear next step.",
    images: [{ url: "/logo.png", width: 810, height: 736 }],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var raw=localStorage.getItem('waymark:v1:settings');if(!raw)return;var parsed=JSON.parse(raw);if(parsed&&parsed.theme==='light'||parsed&&parsed.theme==='dark'){document.documentElement.setAttribute('data-theme',parsed.theme);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchIndex = getSearchIndex();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${barlow.variable} ${barlowCondensed.variable} ${sourceSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-paper text-ink pb-[64px] sm:pb-0">
        <EmblemSprite />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to main content
        </a>
        <StorageProvider>
          <ServiceWorkerRegister />
          <TopNav />
          <main id="main-content">{children}</main>
          <MobileBottomBar />
          <SearchDialog
            items={searchIndex.items}
            roadmaps={searchIndex.roadmaps}
          />
        </StorageProvider>
      </body>
    </html>
  );
}
