import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300","400","500","600","700","800","900"],
});

export const metadata: Metadata = {
  title: "Wellness AI — See What Your Face Says About Your Wellbeing",
  description: "Upload a selfie and receive AI-powered wellness insights in seconds. Sleep, stress, energy, skin — all in one scan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
