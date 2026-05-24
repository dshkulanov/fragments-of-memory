import type { Metadata } from "next";
import { caveat, inter, playfair } from "@/app/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fragments of Memory",
  description: "An interactive digital storytelling scaffold.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
