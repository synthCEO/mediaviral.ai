import "./globals.css";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

export const metadata = {
  title: "media.viral — Zamieniamy widzów w viral",
  description:
    "AI Marketing Operating System dla twórców i marek. Viral Score, AI Video Review i Meta Ads Autopilot w jednym miejscu.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className={`dark ${syne.variable}`}>
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
