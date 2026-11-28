import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/header";
import ChatBot from "@/components/chatbot";
import HideOnHome from "@/components/hide-on-home";
import { PERSONAL_INFO, SEO_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SEO_CONFIG.url),
  title: SEO_CONFIG.title,
  description: SEO_CONFIG.description,
  keywords: [...SEO_CONFIG.keywords],
  authors: [{ name: SEO_CONFIG.author }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SEO_CONFIG.url,
    title: SEO_CONFIG.title,
    description: SEO_CONFIG.description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSONAL_INFO.name,
  jobTitle: PERSONAL_INFO.title,
  url: SEO_CONFIG.url,
  email: PERSONAL_INFO.email,
  sameAs: SOCIAL_LINKS.filter((l) => l.url.startsWith("https")).map((l) => l.url),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          storageKey="hk-theme"
          enableSystem={false}
          disableTransitionOnChange
        >
          <HideOnHome><Header /></HideOnHome>
          <main className="mx-auto w-full max-w-5xl px-2 py-4 lg:px-4 lg:py-8">
            {children}
          </main>
          <HideOnHome><footer className="py-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}
          </footer></HideOnHome>
          <HideOnHome><ChatBot /></HideOnHome>
        </ThemeProvider>
      </body>
    </html>
  );
}
