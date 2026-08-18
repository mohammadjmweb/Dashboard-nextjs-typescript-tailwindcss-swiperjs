import type { Metadata } from "next";

import "./globals.css";

import Provider from "@/components/Provider";

export const metadata: Metadata = {
  title: "Darkpan Dashboard",
  description: "Modern Admin Dashboard built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}