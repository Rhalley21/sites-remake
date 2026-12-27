import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { modeScript } from "@/lib/mode";

export const metadata: Metadata = {
  title: "G&R DEVS | Reformulação e desenvolvimento de sites profissionais",
  description: "Transformamos sites ultrapassados em experiências digitais modernas, rápidas e prontas para gerar contatos. Solicite uma avaliação gratuita.",
  openGraph: { title: "G&R DEVS", description: "Reformulação, modernização e desenvolvimento de sites profissionais.", locale: "pt_BR", type: "website" },
};
export const viewport: Viewport = { themeColor: "#080808" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-mode="normal" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
