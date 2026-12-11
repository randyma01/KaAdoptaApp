"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ClipboardCheck,
  CheckCircle2,
  Clock,
  XCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useKaAdopta } from "@/context/KaAdoptaContext";

export default function SolicitudesPage() {
  const { solicitudes, usuarioActual, actualizarEstadoSolicitud } = useKaAdopta();
  const puedeGestionar =
    usuarioActual.rol === "Organizacion_Albergue" ||
    usuarioActual.rol === "Administrador";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
            <ClipboardCheck className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
              Gestión y evaluación de solicitudes de adopción
            </p>
            <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
              Solicitudes de Adopción ({solicitudes.length})
            </h1>
          </div>
        </div>

        {!puedeGestionar && (
          <p className="rounded-xl border-2 border-[#E5983B] bg-[#FDF3E3] px-4 py-2 text-sm font-bold text-[#0F172A]">
            Cambia al rol <strong>Albergue</strong> o <strong>Administrador</strong> arriba para
            aprobar o rechazar solicitudes.
          </p>
        )}
      </div>

      <div className="space-y-5">
        {solicitudes.map((sol) => (
          <article
            key={sol.id}
            className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-[#1B6B50]">
                <Image
                  src={sol.mascotaImagen}
                  alt={`Mascota ${sol.mascotaNombre}`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-extrabold uppercase text-[#9A5508]">
                      {sol.codigoTrazabilidad} · {sol.entidadNombre}
                    </p>
                    <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                      {sol.mascotaNombre} — Solicitante: {sol.adoptanteNombre}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F3D2E] px-3 py-1.5 text-sm font-extrabold text-[#F5C27B]">
                      <Sparkles className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      {sol.puntajeAfinidad} % afinidad
                    </span>
                    <span
                      className={`rounded-lg px-3.5 py-1.5 text-sm font-extrabold uppercase ${
                        sol.estado === "Aprobada"
                          ? "bg-[#15803D] text-white"
                          : sol.estado === "Rechazada"
                            ? "bg-[#DC2626] text-white"
                            : "bg-[#E5983B] text-[#0F172A]"
                      }`}
                    >
                      {sol.estado}
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-sm font-bold text-[#475569]">
                  Cédula: {sol.adoptanteCedula} · Provincia: {sol.adoptanteProvincia} · Fecha:{" "}
                  {sol.fechaSolicitud}
                </p>

                <p className="mt-3 rounded-xl bg-[#F8FAF9] p-4 text-base text-[#334155]">
                  <strong>Motivo del adoptante:</strong> {sol.motivoAdopcion}
                </p>

                {sol.observacionEntidad && (
                  <p className="mt-2 text-sm font-bold text-[#1B6B50]">
                    Resolución: {sol.observacionEntidad}
                  </p>
                )}

                {puedeGestionar && sol.estado !== "Aprobada" && (
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      aria-label={`Pasar a evaluación la solicitud de ${sol.mascotaNombre} para ${sol.adoptanteNombre}`}
                      onClick={() =>
                        actualizarEstadoSolicitud(
                          sol.id,
                          "En Evaluación",
                          "Expediente del adoptante en entrevista socioambiental."
                        )
                      }
                      className="h-11 rounded-xl border-2 border-[#E5983B] font-extrabold text-[#0F172A] hover:bg-[#FDF3E3]"
                    >
                      <Clock className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Pasar a Evaluación
                    </Button>

                    <Button
                      type="button"
                      aria-label={`Aprobar solicitud de ${sol.mascotaNombre} para ${sol.adoptanteNombre} y transferir carné clínico`}
                      onClick={() =>
                        actualizarEstadoSolicitud(
                          sol.id,
                          "Aprobada",
                          "Adopción aprobada. Carné clínico transferido automáticamente y seguimientos 30/90/180 días creados."
                        )
                      }
                      className="h-11 rounded-xl font-extrabold"
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Aprobar y transferir carné
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      aria-label={`Rechazar solicitud de ${sol.mascotaNombre} para ${sol.adoptanteNombre}`}
                      onClick={() =>
                        actualizarEstadoSolicitud(
                          sol.id,
                          "Rechazada",
                          "Se sugiere otra mascota más acorde a las condiciones actuales del hogar."
                        )
                      }
                      className="h-11 rounded-xl border-2 border-[#DC2626] font-extrabold text-[#DC2626] hover:bg-[#FEF2F2]"
                    >
                      <XCircle className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Rechazar
                    </Button>
                  </div>
                )}

                {sol.estado === "Aprobada" && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                      href="/dashboard/expedientes"
                      className="inline-flex h-10 items-center justify-center rounded-xl border-2 border-[#1B6B50] px-4 text-sm font-extrabold text-[#0F3D2E] transition-colors hover:bg-[#1B6B50] hover:text-white"
                    >
                      Ver carné clínico transferido
                    </Link>
                    <Link
                      href="/dashboard/seguimientos"
                      className="inline-flex h-10 items-center justify-center rounded-xl border-2 border-[#E5983B] px-4 text-sm font-extrabold text-[#0F172A] transition-colors hover:bg-[#FDF3E3]"
                    >
                      Ver hitos 30 / 90 / 180 días
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
