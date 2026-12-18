
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AsMuAI — Assamese Music AI",
  description: "Create original music with AI, celebrating Assamese language and culture."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
