import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IO — Logical Digital Reality on Planet Earth",
  description:
    "IO: Internet Order People Information Connector — connecting people, data, and ideas across the digital fabric of our world.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#050d1a] text-[#e2f0ff]">
        {children}
      </body>
    </html>
  );
}
