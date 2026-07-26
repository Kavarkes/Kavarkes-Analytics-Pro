import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kavarkes Analytics Pro",
  description: "Tu historia como corredor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}