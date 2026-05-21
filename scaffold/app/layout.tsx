import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meridian — Control plane for enterprise AI workforce",
  description:
    "Meridian is the control plane for enterprise AI. Manage every agent, permission, action, and dollar of spend from one operational graph.",
  metadataBase: new URL("https://meridian.example"),
  openGraph: {
    title: "Meridian — Control plane for enterprise AI workforce",
    description:
      "Run your AI workforce like a real organization. One operational graph for every agent, action, and dollar.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0E1A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
