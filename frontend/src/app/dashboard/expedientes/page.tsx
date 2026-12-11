"use client";

import React from "react";
import {
  FileHeart,
  ShieldCheck,
  Syringe,
  ArrowRightLeft,
  Printer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useKaAdopta } from "@/context/KaAdoptaContext";

export default function ExpedientesPage() {
  const { expedientes, usuarioActual, transferirExpedienteClinico } = useKaAdopta();
  const puedeTransferir =
    usuarioActual.rol === "Clinica_Veterinaria" ||
    usuarioActual.rol === "Organizacion_Albergue" ||
    usuarioActual.rol === "Administrador";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
            <FileHeart className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
              Expediente clínico digital y transferencia de carné
            </p>
            <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
              Carnés Clínicos Certificados ({expedientes.length})
            </h1>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => window.print()}
          className="h-11 rounded-xl border-2 border-[#1B6B50] font-extrabold text-[#0F3D2E]"
        >
          <Printer className="mr-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          Imprimir / Guardar PDF
        </Button>
      </div>

      <div className="space-y-6">
        {expedientes.map((exp) => (
          <article
            key={exp.id}
            className="overflow-hidden rounded-2xl border-2 border-[#1B6B50] bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0F3D2E] px-6 py-5 text-white">
              <div>
                <p className="font-mono text-xs font-extrabold uppercase text-[#F5C27B]">
                  {exp.codigoCarne} · Microchip {exp.microchip}
                </p>
                <h2 className="mt-1 font-heading text-2xl font-extrabold text-white">
                  {exp.mascotaNombre} ({exp.especie})
                </h2>
              </div>
              <span
                className={`rounded-lg px-4 py-1.5 text-sm font-extrabold uppercase ${
                  exp.estadoTransferencia === "Transferido al Adoptante"
                    ? "bg-[#15803D] text-white"
                    : "bg-[#E5983B] text-[#0F172A]"
                }`}
              >
                {exp.estadoTransferencia}
              </span>
            </div>

            <div className="p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#F8FAF9] p-4">
                  <p className="text-xs font-extrabold uppercase text-[#64748B]">
                    Clínica certificadora
                  </p>
                  <p className="mt-1 font-bold text-[#0F3D2E]">{exp.clinicaNombre}</p>
                  <p className="text-sm text-[#475569]">
                    {exp.veterinarioResponsable} ({exp.codigoCmv})
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAF9] p-4">
                  <p className="text-xs font-extrabold uppercase text-[#64748B]">
                    Propietario actual del carné
                  </p>
                  <p className="mt-1 font-bold text-[#0F3D2E]">{exp.propietarioActual}</p>
                  <p className="text-sm text-[#475569]">
                    {exp.fechaTransferencia
                      ? `Transferido el ${exp.fechaTransferencia}`
                      : "Custodia temporal de la entidad"}
                  </p>
                </div>

                <div className="rounded-xl bg-[#E8F3EE] p-4">
                  <p className="text-xs font-extrabold uppercase text-[#0F3D2E]">
                    Estado quirúrgico y preventivo
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-extrabold text-[#15803D]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    {exp.castrado ? `Castrado (${exp.fechaCastracion})` : "Pendiente"}
                  </p>
                  <p className="text-sm font-semibold text-[#0F3D2E]">
                    Última desparasitación: {exp.ultimaDesparasitacion}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="flex items-center gap-2 font-heading text-lg font-extrabold text-[#0F3D2E]">
                  <Syringe className="h-5 w-5 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
                  Esquema de Vacunación Certificado
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-[#EDF2EF]">
                        <TableHead className="font-extrabold text-[#0F3D2E]">Vacuna</TableHead>
                        <TableHead className="font-extrabold text-[#0F3D2E]">Aplicación</TableHead>
                        <TableHead className="font-extrabold text-[#0F3D2E]">Próxima dosis</TableHead>
                        <TableHead className="font-extrabold text-[#0F3D2E]">Lote</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {exp.vacunas.map((v) => (
                        <TableRow key={v.lote}>
                          <TableCell className="font-bold text-[#0F3D2E]">{v.nombre}</TableCell>
                          <TableCell>{v.fechaAplicacion}</TableCell>
                          <TableCell className="font-bold text-[#1B6B50]">{v.proximaDosis}</TableCell>
                          <TableCell className="font-mono text-xs font-bold">{v.lote}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#334155]">
                <strong>Observaciones clínicas:</strong> {exp.alergiasOCondiciones}
              </p>

              {puedeTransferir && exp.estadoTransferencia !== "Transferido al Adoptante" && (
                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() =>
                      transferirExpedienteClinico(
                        exp.id,
                        "Andrés Felipe Jiménez Mora"
                      )
                    }
                    className="h-12 rounded-xl px-6 text-base font-extrabold"
                  >
                    <ArrowRightLeft className="mr-2 h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    Ejecutar transferencia atómica del carné al adoptante
                  </Button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
