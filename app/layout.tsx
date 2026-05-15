import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KanaFlash — Hiragana & Katakana Practice",
  description:
    "A friendly kana flashcard app for drilling hiragana and katakana by row with pronunciation and session history.",
};

export const viewport: Viewport = {
  themeColor: "#F7F1E6",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
