import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "aigenieus | AI technology, AI agents and intelligent automation",
  description:
    "aigenieus designs and builds AI agents, custom AI systems and intelligent automation for ambitious teams.",
};

export const viewport: Viewport = { themeColor: "#050608" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      {/* Browser extensions such as ColorZilla add attributes to body before React loads. */}
      <body suppressHydrationWarning>
        <SmoothScroll />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-frost px-5 py-2 text-void focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
