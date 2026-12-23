import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Mukesh Chaudhary — Full Stack MERN Developer",
  description:
    "Mukesh Chaudhary is a final-year B.Tech CSE student at KIET Group of Institutions and a passionate Full Stack MERN Developer interested in scalable web applications, AI, and Blockchain.",
  keywords: [
    "Mukesh Chaudhary",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Software Engineer",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Next.js",
    "B.Tech CSE",
    "Ghaziabad",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-white antialiased selection:bg-[#FF5500]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
