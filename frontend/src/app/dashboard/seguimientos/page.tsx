"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CalendarClock,
  CheckCircle2,
  Upload,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useKaAdopta } from "@/context/KaAdoptaContext";

export default function SeguimientosPage() {
  const {
    seguimientos,
    usuarioActual,
    cargarEvidenciaSeguimiento,
    revisarSeguimiento,
  } = useKaAdopta();

  const [activoId, setActivoId] = useState<string | null>(null);
  const [comentario, setComentario] = useState("");
  const [archivoNombre, setArchivoNombre] = useState("evidencia-bienestar.jpg");

  const puedeRevisar =
    usuarioActual.rol === "Organizacion_Albergue" ||
    usuarioActual.rol === "Administrador";

  const handleCargar = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!comentario.trim()) return;
    cargarEvidenciaSeguimiento(id, comentario.trim(), archivoNombre.trim() || "evidencia.jpg");
    setActivoId(null);
    setComentario("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
          <CalendarClock className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
            Alertas y carga de evidencias a los 30, 90 y 180 días
          </p>
          <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
            Fiscalización Post-Adopción
          </h1>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[30, 90, 180].map((dias) => {
          const total = seguimientos.filter((s) => s.hitoDias === dias).length;
          const aprobados = seguimientos.filter(
            (s) => s.hitoDias === dias && s.estado === "Aprobado"
          ).length;
          return (
            <div
              key={dias}
              className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-5 shadow-sm"
            >
              <p className="text-sm font-extrabold uppercase text-[#9A5508]">
                Hito {dias} días
              </p>
              <p className="mt-2 font-heading text-3xl font-extrabold text-[#0F3D2E]">
                {aprobados} / {total} aprobados
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Recordatorio automático de bienestar post-adopción.
              </p>
            </div>
          );
        })}
      </div>

      <div className="space-y-5">
        {seguimientos.map((seg) => (
          <article
            key={seg.id}
            className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-6 shadow-sm"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#1B6B50]">
                <Image
                  src={seg.mascotaImagen}
                  alt={`Seguimiento de ${seg.mascotaNombre}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold uppercase text-[#9A5508]">
                      Hito de {seg.hitoDias} días · Fecha límite: {seg.fechaLimite}
                    </p>
                    <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                      {seg.mascotaNombre} — Adoptante: {seg.adoptanteNombre}
                    </h2>
                    <p className="text-sm font-semibold text-[#475569]">
                      Entidad fiscalizadora: {seg.entidadNombre}
                    </p>
                  </div>

                  <span
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-extrabold uppercase ${
                      seg.estado === "Aprobado"
                        ? "bg-[#15803D] text-white"
                        : seg.estado === "Alerta"
                          ? "bg-[#DC2626] text-white"
                          : seg.estado === "En Revisión"
                            ? "bg-[#1B6B50] text-white"
                            : "bg-[#E5983B] text-[#0F172A]"
                    }`}
                  >
                    {seg.estado}
                  </span>
                </div>

                {seg.comentarioAdoptante && (
                  <div className="mt-4 rounded-xl bg-[#F8FAF9] p-4 text-sm text-[#334155]">
                    <p>
                      <strong>Evidencia del adoptante ({seg.fechaCarga}):</strong>{" "}
                      {seg.comentarioAdoptante}
                    </p>
                    <p className="mt-1 font-mono text-xs font-bold text-[#1B6B50]">
                      Archivo adjunto: {seg.archivoEvidencia}
                    </p>
                  </div>
                )}

                {seg.revisionEntidad && (
                  <p className="mt-2 text-sm font-bold text-[#15803D]">
                    Dictamen del albergue: {seg.revisionEntidad}
                  </p>
                )}

                {/* CARGA DE EVIDENCIA POR ADOPTANTE */}
                {seg.estado === "Pendiente" && activoId !== seg.id && (
                  <div className="mt-4">
                    <Button
                      type="button"
                      onClick={() => setActivoId(seg.id)}
                      className="h-11 rounded-xl font-extrabold"
                    >
                      <Upload className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Subir evidencia del día {seg.hitoDias}
                    </Button>
                  </div>
                )}

                {activoId === seg.id && (
                  <form
                    onSubmit={(e) => handleCargar(e, seg.id)}
                    className="mt-4 space-y-4 rounded-xl border-2 border-[#1B6B50] bg-[#F8FAF9] p-5"
                  >
                    <div>
                      <Label htmlFor={`seg-file-${seg.id}`} className="text-sm font-extrabold text-[#0F3D2E]">
                        Nombre de fotografía o video de evidencia
                      </Label>
                      <Input
                        id={`seg-file-${seg.id}`}
                        required
                        value={archivoNombre}
                        onChange={(e) => setArchivoNombre(e.target.value)}
                        className="mt-2 h-11 rounded-xl border-2 border-[#CBD5E1] bg-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`seg-com-${seg.id}`} className="text-sm font-extrabold text-[#0F3D2E]">
                        Reporte de bienestar y adaptación
                      </Label>
                      <Textarea
                        id={`seg-com-${seg.id}`}
                        required
                        rows={3}
                        value={comentario}
                        onChange={(e) => setComentario(e.target.value)}
                        placeholder="Describe alimentación, ánimo, controles veterinarios y adaptación al hogar..."
                        className="mt-2 rounded-xl border-2 border-[#CBD5E1] bg-white"
                      />
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Button
                        type="submit"
                        className="h-11 rounded-xl font-extrabold"
                      >
                        Enviar evidencia a revisión
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setActivoId(null)}
                        className="h-11 rounded-xl border-2 border-[#CBD5E1] font-bold"
                      >
                        Cancelar
                      </Button>
                    </div>
                  </form>
                )}

                {/* REVISIÓN POR ALBERGUE / ADMIN */}
                {puedeRevisar && seg.estado === "En Revisión" && (
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-4">
                    <Button
                      type="button"
                      onClick={() =>
                        revisarSeguimiento(
                          seg.id,
                          true,
                          "Evidencia satisfactoria. Bienestar confirmado."
                        )
                      }
                      className="h-11 rounded-xl bg-gradient-to-r from-[#15803D] to-[#166534] font-extrabold text-white shadow-sm hover:from-[#166534] hover:to-[#14532D]"
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Aprobar seguimiento
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        revisarSeguimiento(
                          seg.id,
                          false,
                          "Se solicita visita o fotografía adicional para verificar condición."
                        )
                      }
                      className="h-11 rounded-xl border-2 border-[#DC2626] font-extrabold text-[#DC2626]"
                    >
                      <AlertTriangle className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      Marcar alerta
                    </Button>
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
