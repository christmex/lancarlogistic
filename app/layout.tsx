import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lancar Cargo - Freight Forwarding",
  description: "Jasa Forwarder Terbaik Indonesia",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-slate-600 antialiased selection:bg-orange-100 selection:text-orange-600`}>
        {children}
      </body>
    </html>
  );
}