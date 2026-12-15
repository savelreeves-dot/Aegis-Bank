
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aegis Bank",
  description: "Aegis Bank demo banking application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
