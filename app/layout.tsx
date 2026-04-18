import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

// Memanggil font
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Undangan Pernikahan",
  description: "Undangan pernikahan islami elegan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      {/* Memasukkan variabel font ke body agar bisa dipakai Tailwind */}
      <body className={`${playfair.variable} ${montserrat.variable} font-sans antialiased bg-ivory text-charcoal`}>
        {children}
      </body>
    </html>
  );
}