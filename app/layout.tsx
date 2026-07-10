import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yasin Doğru | Portfolio",
  description:
    "AI and Data Science student portfolio featuring machine learning, data analysis, and software development experience.",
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