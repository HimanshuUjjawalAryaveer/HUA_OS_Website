import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { project } from "@/data/project";
import "./globals.css";
import "./contact-form.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  title: { default: "HUA OS — Engineering a Modern Operating System", template: "%s | HUA OS" },
  description: project.description,
  applicationName: "HUA OS",
  keywords: ["HUA OS", "operating system", "x86-64", "kernel development", "SMP", "memory management"],
  openGraph: { type: "website", siteName: "HUA OS", title: "HUA OS — Engineering a Modern Operating System", description: project.description, images: ["/og-hua.svg"] },
  twitter: { card: "summary_large_image", title: "HUA OS", description: project.description, images: ["/og-hua.svg"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning><body><a className="skip-link" href="#main-content">Skip to content</a><ThemeProvider><Header /><main id="main-content">{children}</main><Footer /></ThemeProvider></body></html>;
}
