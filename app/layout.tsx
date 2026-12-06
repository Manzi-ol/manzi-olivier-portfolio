import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manzi Olivier — Portfolio",
  description:
    "Full-stack developer & team leader who shipped 100 projects across web, AI, and full-stack platforms for Rwanda and beyond.",
  keywords: ["Manzi Olivier", "developer", "Rwanda", "Next.js", "portfolio", "100 projects"],
  authors: [{ name: "Manzi Olivier" }],
  openGraph: {
    title: "Manzi Olivier — Portfolio",
    description:
      "Full-stack developer & team leader with 100 shipped projects across web, AI, and full-stack platforms.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
