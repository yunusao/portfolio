import "./globals.css";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Container from "@/components/Container";
import IntroGate from "@/components/IntroGate";
import RouteGate from "@/components/RouteGate";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Prod by Yao",
  description: "Projects, skills, and case studies.",
};

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.className} antialiased tracking-tight`}>
      <body className="min-h-screen bg-brand-bg text-brand-ink">
        <Header />

        <main className="py-10">
          <IntroGate>
            <RouteGate>{children}</RouteGate>
          </IntroGate>
        </main>

        <footer className="border-t border-brand-border py-8">
          <Container>
            <p className="text-sm text-brand-muted">
              © {new Date().getFullYear()} • Built with Next.js and Tailwind CSS.{" "}
            </p>
          </Container>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
