import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ShieldCheck, ArrowRight, Check } from "lucide-react";
import type { Mascota } from "@/types/kaadopta";

interface FichaMascotaCardProps {
  mascota: Mascota;
  puntajeAfinidad?: number;
}

const ESTADO_TEXT: Record<Mascota["estadoAdopcion"], string> = {
  Disponible: "text-[#1B6B50]",
  "En Evaluación": "text-[#9A5508]",
  Adoptada: "text-[#475569]",
};

export function FichaMascotaCard({
  mascota,
  puntajeAfinidad,
}: FichaMascotaCardProps) {
  return (
    <article className="apple-card apple-card-hover group flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDF2EF]">
        <Image
          src={mascota.imagen}
          alt={`${mascota.nombre}, ${mascota.especie.toLowerCase()} ${mascota.raza} en ${mascota.provincia}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        {typeof puntajeAfinidad === "number" && (
          <div className="absolute right-3 top-3 rounded-lg bg-[#0F3D2E]/90 px-3 py-1.5 text-xs font-bold tracking-wide text-[#F5C27B] backdrop-blur-md">
            {puntajeAfinidad} % afinidad
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.14em]">
          <span className={ESTADO_TEXT[mascota.estadoAdopcion]}>
            {mascota.estadoAdopcion}
          </span>
          <span className="text-[#64748B]">
            {mascota.tamano} · {mascota.edadEtiqueta}
          </span>
        </div>

        <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-[#0F172A]">
          {mascota.nombre}
        </h3>
        <p className="text-base font-medium text-[#475569]">{mascota.raza}</p>

        <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-[#334155]">
          <MapPin className="h-4 w-4 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
          {mascota.canton}, {mascota.provincia}
        </p>

        <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-[#475569]">
          {mascota.descripcion}
        </p>

        <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs font-semibold text-[#334155]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#0F3D2E]">
            {mascota.fichaSanitaria.vacunado && (
              <span className="inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2.25} aria-hidden="true" />
                Vacunada
              </span>
            )}
            {mascota.fichaSanitaria.castrado && (
              <span className="inline-flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={2.25} aria-hidden="true" />
                Castrada
              </span>
            )}
          </div>
          <p className="flex items-center gap-1.5 text-[#475569]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1B6B50]" strokeWidth={2} aria-hidden="true" />
            <span className="truncate">{mascota.entidadNombre}</span>
          </p>
        </div>

        <div className="mt-6 pt-1">
          <Link
            href={`/mascotas/${mascota.slug}`}
            className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#1B6B50] to-[#124A37] px-5 text-[15px] font-bold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md"
          >
            Conocer a {mascota.nombre}
            <ArrowRight className="ml-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
