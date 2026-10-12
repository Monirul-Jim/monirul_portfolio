import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Monirul Islam Jim | Full-Stack & Mobile Engineer",
  description:
    "Full-stack and mobile engineer from Dhaka, Bangladesh. I build web apps with Next.js and Node.js, and mobile apps with React Native and Flutter, including apps live on Google Play.",
  openGraph: {
    title: "Monirul Islam Jim | Full-Stack & Mobile Engineer",
    description:
      "Web apps with Next.js and Node.js, mobile apps with React Native and Flutter.",
    type: "website",
    images: ["/my_picture.jpg"],
  },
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
        {children}
      </body>
    </html>
  );
}
