import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Scripture Link | 经纬",
  description: "结合极简美学、社交搭子与游戏化成长体系的年轻化圣经学习平台。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="bg-gray-50 text-gray-900 min-h-full font-sans antialiased">
        <main className="max-w-md mx-auto bg-white min-h-screen relative pb-20 shadow-xl shadow-gray-200/50">
          {children}
          <BottomNav />
        </main>
      </body>
    </html>
  );
}
