import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ravindra Kumar - Full-Stack Software Engineer",
  description: "Modern 3D Portfolio of Ravindra Kumar, specializing in MERN stack, real-time systems, and AWS cloud architecture.",
};

import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/layout/CustomCursor";
import Footer from "@/components/layout/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark antialiased`} style={{ scrollBehavior: 'smooth' }}>
      <body className="min-h-full flex flex-col bg-black text-white relative cursor-none">
        <CustomCursor />
        <Navbar />
        <main className="flex-grow w-full h-full relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
