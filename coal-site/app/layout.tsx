import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XXXX Coal Supply",
  description: "Domestic coal supply and coordinated logistics for industrial consumers in India.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
