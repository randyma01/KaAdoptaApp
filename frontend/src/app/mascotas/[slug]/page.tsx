import React, { Suspense } from "react";
import type { Metadata } from "next";
import mascotasData from "../../../../data/mascotas.json";
import type { Mascota } from "@/types/kaadopta";
import { MascotaDetalleClient } from "@/components/MascotaDetalleClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return (mascotasData as Mascota[]).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const mascota = (mascotasData as Mascota[]).find((m) => m.slug === slug);

  if (!mascota) {
    return {
      title: "Ficha de Mascota",
      description: "Consulta la ficha sanitaria certificada en KàAdopta Mascotas.",
    };
  }

  return {
    title: `${mascota.nombre} (${mascota.raza}) en Adopción — ${mascota.provincia}`,
    description: `${mascota.descripcion} Respaldado por ${mascota.entidadNombre}. Vacunación y castración certificadas.`,
    openGraph: {
      title: `Adopta a ${mascota.nombre} en ${mascota.canton}, ${mascota.provincia} | KàAdopta`,
      description: mascota.descripcion,
      images: [{ url: mascota.imagen, alt: `Fotografía oficial de ${mascota.nombre}` }],
      locale: "es_CR",
      type: "article",
    },
  };
}

async function MascotaDetalleContent({ params }: PageProps) {
  const { slug } = await params;
  return <MascotaDetalleClient slug={slug} />;
}

export default function MascotaDetallePage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8FAF9] text-lg font-bold text-[#0F3D2E]">
          Cargando ficha sanitaria...
        </div>
      }
    >
      <MascotaDetalleContent params={params} />
    </Suspense>
  );
}
