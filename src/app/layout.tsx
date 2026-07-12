import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TransitOps — AI-Powered Fleet & Logistics Management",
  description:
    "Enterprise-grade fleet management platform with AI-powered route optimization, real-time tracking, predictive maintenance, and comprehensive analytics.",
  keywords: [
    "fleet management",
    "logistics",
    "AI",
    "route optimization",
    "vehicle tracking",
    "maintenance",
    "fuel management",
  ],
  authors: [{ name: "TransitOps" }],
  openGraph: {
    title: "TransitOps — AI-Powered Fleet & Logistics Management",
    description: "Enterprise-grade fleet management platform with AI-powered insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${plusJakarta.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
