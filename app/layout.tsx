import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FloatingButtons from "@/components/FloatingButtons";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Smart Choice Tour and Travels | Premium Taxi & Tour Packages",
  description: "Your trusted travel partner for outstation trips, local tours, and premium car rentals across India. Book Innova, Dzire, or customized tour packages instantly.",
  keywords: "Travel Agency, Tour Packages, Car Rental, Taxi Service, Char Dham Yatra, Outstation Taxi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
        <FloatingButtons />
      </body>
    </html>
  );
}
