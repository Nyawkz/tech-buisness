import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Tech Business — Corporate Simulator",
  description: "Технологическая бизнес-симуляция: создавай устройства, развивай компанию и изучай технологии.",
  manifest: `${basePath}/manifest.json`,
  applicationName: "Tech Business",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Tech Business" },
  icons: {
    icon: `${basePath}/icon.svg`,
    apple: `${basePath}/icon.svg`,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
