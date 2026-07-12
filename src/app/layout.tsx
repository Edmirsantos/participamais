import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "leaflet/dist/leaflet.css";
import "video.js/dist/video-js.css";

import "@/app/globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "Participa+ | A voz das comunidades de STP",
    template: "%s | Participa+"
  },
  description:
    "Plataforma cívica gratuita para reportar problemas, participar em consultas, acompanhar projetos e aproximar as comunidades de São Tomé e Príncipe.",
  applicationName: "Participa+",
  keywords: ["São Tomé e Príncipe", "participação cívica", "comunidade", "ciência"],
  openGraph: {
    title: "Participa+",
    description: "A voz das comunidades de São Tomé e Príncipe.",
    locale: "pt_ST",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0d131c" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-ST" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#conteudo"
            className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lift transition-transform focus:translate-y-0"
          >
            Saltar para o conteúdo
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
