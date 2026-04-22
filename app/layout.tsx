import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/CartContext";
import { ToastProvider } from "@/lib/ToastContext";
import ToastViewport from "@/components/ToastViewport";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nimbus.example.com"),
  title: {
    default: "Nimbus — Everyday essentials, thoughtfully designed.",
    template: "%s · Nimbus",
  },
  description:
    "A small, considered collection of apparel and accessories made to last. Built with Next.js and Stripe.",
  keywords: [
    "Nimbus",
    "apparel",
    "accessories",
    "sustainable fashion",
    "everyday essentials",
  ],
  authors: [{ name: "Nimbus" }],
  openGraph: {
    title: "Nimbus — Everyday essentials, thoughtfully designed.",
    description:
      "A small, considered collection of apparel and accessories made to last.",
    type: "website",
    locale: "en_US",
    siteName: "Nimbus",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nimbus",
    description:
      "A small, considered collection of apparel and accessories made to last.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <ToastProvider>
          <CartProvider>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
              }}
            >
              <Navbar />
              <main
                id="main"
                style={{ flex: 1, display: "flex", flexDirection: "column" }}
              >
                {children}
              </main>
              <Footer />
            </div>
            <ToastViewport />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
