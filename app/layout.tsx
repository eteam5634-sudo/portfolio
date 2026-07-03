import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.example.com"),
  title: {
    default: "Loveth | Full Stack Developer Portfolio",
    template: "%s | Loveth",
  },
  description:
    "Premium full stack developer portfolio showcasing modern web products, SaaS platforms, APIs, dashboards, and AI integrations.",
  keywords: [
    "Full Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Portfolio",
    "SaaS Developer",
    "API Integration",
  ],
  authors: [{ name: "Loveth", url: "mailto:lovethsquad47@gmail.com" }],
  openGraph: {
    title: "Loveth | Full Stack Developer Portfolio",
    description:
      "Premium full stack developer portfolio with modern design, polished UX, and production-ready engineering.",
    type: "website",
    locale: "en_US",
    images: ["/images/profile.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Loveth | Full Stack Developer Portfolio",
    description:
      "Premium full stack developer portfolio with modern design, polished UX, and production-ready engineering.",
    images: ["/images/profile.png"],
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
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
