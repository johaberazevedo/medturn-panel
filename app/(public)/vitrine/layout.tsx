import type { Metadata, Viewport } from "next";

const title = "MedTurn | Gestão inteligente de escalas médicas";
const description =
  "Organize plantões, trocas e produção médica de uma equipe ou de várias unidades. Agende uma demonstração do MedTurn para o seu serviço.";
const canonicalUrl = "https://www.medturnapp.com/vitrine";
const preview = "/noprecache/vitrine/v3-1/compartilhar.jpg";

export const viewport: Viewport = { themeColor: "#062d2d", viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.medturnapp.com"),
  title: { absolute: title },
  description,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "MedTurn",
    locale: "pt_BR",
    type: "website",
    images: [{ url: preview, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [preview] },
};

export default function VitrineLayout({ children }: { children: React.ReactNode }) {
  return children;
}
