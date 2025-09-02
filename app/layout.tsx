
// ---------- File: apps/app/app/layout.tsx ----------
import type { Metadata } from "next";
import Providers from "@/components/Providers";
import "./globals.css"; // optional: add if you have global styles or Tailwind

export const metadata: Metadata = {
  title: "OpenBoard App — Mock Profile",
  description: "Preview GitHub login and profile build flow",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}