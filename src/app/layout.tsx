import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mp3Hub | Latest Music Portal",
  description: "Download and stream the latest high-quality MP3s for free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-body">
        {children}
      </body>
    </html>
  );
}
