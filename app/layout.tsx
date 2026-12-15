import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Business — Corporate Simulator",
  description: "Технологическая бизнес-симуляция: создавай устройства, развивай компанию и изучай технологии.",
  manifest: "/manifest.json",
  applicationName: "Tech Business",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Tech Business" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
