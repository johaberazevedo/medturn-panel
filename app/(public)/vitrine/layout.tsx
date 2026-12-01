import type { Metadata } from "next";
import VitrineMotionProvider from "./_components/VitrineMotionProvider";

const title = "MedTurn | Gestão de escalas médicas para hospitais";
const description =
  "Gerencie escalas médicas, trocas de plantão e conflitos entre hospitais em uma plataforma para coordenações e grupos médicos.";
const canonicalUrl = "https://www.medturnapp.com/vitrine";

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
    images: [
      {
        url: "/og-medturn-vitrine.png",
        width: 1200,
        height: 630,
        alt: "MedTurn - Gestão de escalas médicas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-medturn-vitrine.png"],
  },
};

export default function VitrineLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <VitrineMotionProvider>{children}</VitrineMotionProvider>;
}
