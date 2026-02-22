import type { Metadata } from "next";
import { Geist, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import NextAuthSessionProvider from './provider';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Outfit({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Service Finder Platform",
  description: "Tired of unreliable handymen,  hidden fees, or endless scrolling through unverified listings? TrustFix is a smart, user-friendly platform that connects you with verified, local repair and service professionals—from plumbers and electricians to phone technicians and appliance fixers—in just a few taps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextAuthSessionProvider>
        <div className="min-h-screen bg-background text-foreground antialiased">
          <Header />
        {children}

        </div>
        </NextAuthSessionProvider>
      </body>
    </html>
  );
}
