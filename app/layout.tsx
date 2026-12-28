import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter/SiteFooter";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nirela Designs | Brand Identity & Visual Consultancy",
  description:
    "Nirela Designs builds strategic brand identities, visual systems, and digital experiences with clarity and purpose.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
