import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manzi Olivier — Portfolio",
  description:
    "Full-stack developer & team leader building impactful software for Rwanda and beyond.",
  keywords: ["Manzi Olivier", "developer", "Rwanda", "Next.js", "portfolio"],
  authors: [{ name: "Manzi Olivier" }],
  openGraph: {
    title: "Manzi Olivier — Portfolio",
    description: "Full-stack developer & team leader building impactful software.",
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
