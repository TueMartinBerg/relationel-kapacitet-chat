import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joint Action Chat",
  description: "Chat interface til relationel kapacitet målinger",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da">
      <body className="antialiased">{children}</body>
    </html>
  );
}
