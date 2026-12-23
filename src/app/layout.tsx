import type { Metadata } from "next";
import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { ResumeModalProvider } from "@/context/ResumeModalContext";
import ResumeFAB from "@/components/ResumeFAB";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} | ${portfolioData.personal.roleSubtitle}`,
  description: portfolioData.about.summary,
  keywords: [
    portfolioData.personal.name,
    "Portfolio",
    "Solutions Strategist",
    "Computer Science & Engineering",
    "Machine Learning",
    "88GB",
    "Predictive Diagnostics",
    "Differential Evolution",
  ],
  authors: [{ name: portfolioData.personal.name }],
  openGraph: {
    title: `${portfolioData.personal.name} | ${portfolioData.personal.roleSubtitle}`,
    description: portfolioData.personal.valueTagline,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${inter.variable} ${dancingScript.variable} font-sans min-h-screen flex flex-col antialiased`}
      >
        <ResumeModalProvider>
          {children}
          <ResumeFAB />
          <CustomCursor />
        </ResumeModalProvider>
      </body>
    </html>
  );
}
