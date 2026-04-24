import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vedant Pandya — AI Product Engineer",
  description:
    "Full Stack Software Engineer with 3+ years of experience building end-to-end web applications, AI agents platforms, and real-time systems.",
  keywords: ["Vedant Pandya", "Full Stack Engineer", "React", "Next.js", "AI Engineer", "Portfolio"],
  openGraph: {
    title: "Vedant Pandya — AI Product Engineer",
    description: "Terminal Portfolio — Explore the work of Vedant Pandya",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
