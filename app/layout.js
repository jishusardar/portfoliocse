import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";


const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://jishu-sardar.vercel.app";
const title = "jishu@portfolio: Jishu Sardar";
const description =
  "Resume dashboard of Jishu Sardar — Backend & AI Engineer.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Jishu Sardar Portfolio",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport = {
  themeColor: "#020304",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrainsMono.variable} data-theme="hollywood">
      <body className="min-h-screen bg-[var(--term-bg)] font-mono text-[var(--term-fg)] antialiased lg:overflow-hidden" suppressHydrationWarning>
        {children}
<SpeedInsights/>
<Analytics/>
      </body>
    </html>
  );
}
