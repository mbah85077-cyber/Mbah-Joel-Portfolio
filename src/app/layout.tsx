import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mbah-joel-portfolio.vercel.app"),
  title: {
    default: "Mbah Joel | Full-Stack AI Engineer",
    template: "%s | Mbah Joel",
  },
  description:
    "Mbah Joel is an aspiring full-stack AI engineer, software developer and technology builder exploring artificial intelligence, modern web development and impactful digital products.",
  keywords: [
    "Mbah Joel",
    "Full-Stack AI Engineer",
    "Software Engineer",
    "Artificial Intelligence",
    "Web Development",
    "Next.js",
    "Technology Entrepreneur",
  ],
  authors: [{ name: "Mbah Joel" }],
  creator: "Mbah Joel",
  openGraph: {
    title: "Mbah Joel | Engineering Ideas into Impact",
    description:
      "Explore my engineering journey, projects, technical interests and vision for building impactful technology.",
    siteName: "Mbah Joel Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mbah Joel | Engineering Ideas into Impact",
    description:
      "Aspiring full-stack AI engineer building meaningful digital products.",
  },
  robots: {
    index: true,
    follow: true,
  },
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