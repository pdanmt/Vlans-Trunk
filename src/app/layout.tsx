import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextProvider } from "../../provider";
import './global.css'
import { Layout } from "../../components/layout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VLAN e TRUNK",
  description: "Site feito para apresentação de trabalho de Redes de Computadores acerca de VLANs e trunks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <NextProvider>
          <Layout>
            {children}
          </Layout>
        </NextProvider>
      </body>
    </html>
  );
}
