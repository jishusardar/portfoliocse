import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "jishu@portfolio:— Jishu Sardar",
  description:
    "Hollywood tmux-style tiling terminal resume dashboard of Jishu Sardar — Backend & AI Engineer.",
};

export const viewport = {
  themeColor: "#020304",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrainsMono.variable} data-theme="hollywood">
      <body className="min-h-screen bg-[var(--term-bg)] font-mono text-[var(--term-fg)] antialiased lg:overflow-hidden">
        {children}
      </body>
    </html>
  );
}
