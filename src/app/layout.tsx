import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GetQueryClient from "@/lib/get-query-client";
import { CartProvider } from "@/contexts/CartContext";
import { Suspense } from "react";
import localFont from "next/font/local";

const vazirFont = localFont({
  src: [
    {
      path: "../../public/fonts/Peyda-Medium.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Top Menu ",
  description: "لیست محصولات",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${vazirFont.variable} ${geistMono.variable} antialiased `}
      >
        <Suspense
          fallback={
            <div className="text-xl w-full text-center ">درحال بارگذاری</div>
          }
        >
          <GetQueryClient>
            <CartProvider>
              <main className="bg-[#241b20] min-h-screen ">{children}</main>
            </CartProvider>
          </GetQueryClient>
        </Suspense>
      </body>
    </html>
  );
}
