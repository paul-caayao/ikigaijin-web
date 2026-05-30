import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Saira_Condensed } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const saira = Saira_Condensed({
  variable: "--font-saira",
  subsets: ["latin"],
  weight: ["800"],
});

export const metadata: Metadata = {
  title: "IkigaiJin",
  description: "Cycling Club",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${saira.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#0b0b0d]">
        {children}
      </body>
    </html>
  );
}