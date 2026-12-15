import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Business — Corporate Simulator",
  description: "Build a technology company, develop products and reshape the market.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
