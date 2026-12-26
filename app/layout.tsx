import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { scriptTema } from "@/components/tema";
import { Vida } from "@/components/vida";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [{ url: "/brand/mascote/capa-social.png", width: 1200, height: 630, alt: "Mascote e nome da Hydra Labs" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f6ff" },
    { media: "(prefers-color-scheme: dark)", color: "#120d1c" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // O script do tema escreve data-tema antes da hidratação.
    <html lang="pt-BR" className={`${figtree.variable} ${gabarito.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
        <noscript>
          <style>{".botao-tema{display:none!important}"}</style>
        </noscript>
        {children}
        <Vida />
      </body>
    </html>
  );
}
