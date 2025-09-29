import "./globals.css";
import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";

export const metadata: Metadata = {
  title: "Foundri — Design & Frontend Studio",
  description: "Local, women/queer-owned studio building fast, beautiful sites.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
