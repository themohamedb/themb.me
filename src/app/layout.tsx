import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic, Instrument_Serif } from "next/font/google";
import { profile } from "@/content/site/profile";
import { isLocale, localeMeta, type Locale } from "@/site/i18n";
import { LocaleProvider } from "@/site/locale";
import { PreviewWatch } from "@/site/components/PreviewWatch";
import "@/styles/globals.css";
import "@/styles/site.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
// Not preloaded: most visitors never switch to Arabic, so they shouldn't pay for the font.
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500"], variable: "--font-arabic", preload: false });

const description =
  "Mohamed Bashir is a self-taught design engineer. He leads product at Nasiye and writes down how things get made.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: profile.name, template: `%s · ${profile.name}` },
  description,
  openGraph: { title: profile.name, description, url: profile.url, siteName: profile.name, type: "website" },
  twitter: { card: "summary_large_image", title: profile.name, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const saved = (await cookies()).get("locale")?.value;
  const locale: Locale = isLocale(saved) ? saved : "en";

  return (
    <html
      lang={locale}
      dir={localeMeta[locale].dir}
      className={`${sans.variable} ${mono.variable} ${serif.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <body className="site">
        <LocaleProvider initial={locale}>{children}</LocaleProvider>
        <PreviewWatch />
      </body>
    </html>
  );
}
