import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { KaAdoptaProvider } from "@/context/KaAdoptaContext";

export const metadata: Metadata = {
  title: {
    default: "KàAdopta Mascotas | Adopción Responsable y Trazable en Costa Rica",
    template: "%s | KàAdopta Mascotas",
  },
  description:
    "Plataforma digital costarricense para la adopción formal, verificación sanitaria veterinaria, afinidad de hogar y seguimiento post-adopción conforme a las Leyes N.° 7451 y N.° 8968.",
  openGraph: {
    title: "KàAdopta Mascotas — Adopción Responsable en Costa Rica",
    description:
      "Conecta con albergues y clínicas veterinarias acreditadas. Expediente clínico digital y afinidad real para tu hogar.",
    locale: "es_CR",
    type: "website",
    siteName: "KàAdopta Mascotas",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CR" className="h-full">
      <body className="min-h-full flex flex-col bg-[#F8FAF9] text-[#1E293B]">
        <a href="#contenido-principal" className="skip-link">
          Saltar al contenido principal
        </a>
        <KaAdoptaProvider>{children}</KaAdoptaProvider>
      </body>
    </html>
  );
}
