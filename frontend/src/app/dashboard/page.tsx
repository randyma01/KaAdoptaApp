"use client";

import React from "react";
import Link from "next/link";
import {
  PawPrint,
  ClipboardCheck,
  FileHeart,
  CalendarClock,
  ShieldAlert,
  ArrowRight,
  Building2,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useKaAdopta } from "@/context/KaAdoptaContext";

export default function DashboardHomePage() {
  const {
    usuarioActual,
    mascotas,
    solicitudes,
    expedientes,
    seguimientos,
    entidades,
    auditoria,
  } = useKaAdopta();

  const disponibles = mascotas.filter((m) => m.estadoAdopcion === "Disponible").length;
  const pendientesSol = solicitudes.filter((s) => s.estado !== "Aprobada" && s.estado !== "Rechazada").length;
  const transferidos = expedientes.filter((e) => e.estadoTransferencia === "Transferido al Adoptante").length;
  const segPendientes = seguimientos.filter((s) => s.estado === "Pendiente" || s.estado === "En Revisión").length;

  return (
    <div className="space-y-8">
      {/* BANNER SUPERIOR DEL DASHBOARD */}
      <section className="rounded-3xl bg-gradient-to-br from-[#0F3D2E] via-[#15523D] to-[#1B6B50] p-8 text-white shadow-lg">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#F5C27B]">
          Panel Integral · KàAdopta Mascotas
        </p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
          Bienvenido, {usuarioActual.nombre}
        </h1>
        <p className="mt-2 max-w-2xl text-base text-[#E2EFEA]">
          Rol activo: <strong>{usuarioActual.rol.replace("_", " ")}</strong>. Gestiona
          adopciones, expedientes clínicos, acreditaciones y seguimiento post-adopción en
          tiempo real.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/dashboard/solicitudes"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#E5983B] to-[#D9821E] px-6 text-sm font-extrabold text-[#0F172A] shadow-sm transition-all hover:shadow-md"
          >
            Revisar solicitudes ({solicitudes.length})
            <ArrowRight className="ml-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
          <Link
            href="/dashboard/mascotas/nueva"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/35 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0F3D2E]"
          >
            Publicar nueva mascota
          </Link>
        </div>
      </section>

      {/* TARJETAS KPI SOBRIAS */}
      <section aria-label="Indicadores clave de la plataforma" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="apple-card rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Mascotas</span>
            <PawPrint className="h-5 w-5 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-3 font-heading text-4xl font-extrabold text-[#0F172A]">
            {mascotas.length}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#1B6B50]">
            {disponibles} disponibles hoy
          </p>
        </div>

        <div className="apple-card rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Solicitudes</span>
            <ClipboardCheck className="h-5 w-5 text-[#9A5508]" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-3 font-heading text-4xl font-extrabold text-[#0F172A]">
            {solicitudes.length}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#9A5508]">
            {pendientesSol} en trámite activo
          </p>
        </div>

        <div className="apple-card rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Carnés Clínicos</span>
            <FileHeart className="h-5 w-5 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-3 font-heading text-4xl font-extrabold text-[#0F172A]">
            {expedientes.length}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#15803D]">
            {transferidos} transferidos
          </p>
        </div>

        <div className="apple-card rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Seguimientos</span>
            <CalendarClock className="h-5 w-5 text-[#0F3D2E]" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className="mt-3 font-heading text-4xl font-extrabold text-[#0F172A]">
            {seguimientos.length}
          </p>
          <p className="mt-1 text-sm font-semibold text-[#475569]">
            {segPendientes} hitos activos
          </p>
        </div>
      </section>

      {/* ACCESOS DIRECTOS + ENTIDADES */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-6">
          <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
            Últimas solicitudes de adopción
          </h2>
          <div className="mt-4 space-y-3">
            {solicitudes.slice(0, 4).map((sol) => (
              <div
                key={sol.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAF9] p-4"
              >
                <div>
                  <p className="font-heading text-lg font-extrabold text-[#0F3D2E]">
                    {sol.mascotaNombre} — {sol.adoptanteNombre}
                  </p>
                  <p className="text-sm font-semibold text-[#475569]">
                    {sol.codigoTrazabilidad} · Afinidad {sol.puntajeAfinidad} %
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-lg px-3 py-1 text-xs font-extrabold uppercase ${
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
            ))}
          </div>
          <Link
            href="/dashboard/solicitudes"
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl border-2 border-[#1B6B50] font-extrabold text-[#0F3D2E] transition-colors hover:bg-[#1B6B50] hover:text-white"
          >
            Administrar todas las solicitudes
          </Link>
        </div>

        <div className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
              Entidades acreditadas ({entidades.length})
            </h2>
            <Building2 className="h-6 w-6 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="mt-4 space-y-3">
            {entidades.slice(0, 4).map((ent) => (
              <div
                key={ent.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAF9] p-4"
              >
                <div>
                  <p className="font-heading text-base font-extrabold text-[#0F3D2E]">
                    {ent.nombre}
                  </p>
                  <p className="text-sm font-semibold text-[#475569]">
                    {ent.canton}, {ent.provincia} · {ent.identificacionLegal}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-lg px-3 py-1 text-xs font-extrabold uppercase ${
                    ent.estado === "Acreditada"
                      ? "bg-[#1B6B50] text-white"
                      : ent.estado === "Pendiente"
                        ? "bg-[#E5983B] text-[#0F172A]"
                        : "bg-[#DC2626] text-white"
                  }`}
                >
                  {ent.estado}
                </span>
              </div>
            ))}
          </div>
          <Link
            href="/dashboard/acreditacion"
            className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl border-2 border-[#1B6B50] font-extrabold text-[#0F3D2E] transition-colors hover:bg-[#1B6B50] hover:text-white"
          >
            Ir al módulo de acreditación
          </Link>
        </div>
      </section>

      {/* BITÁCORA DE AUDITORÍA (DN01 Sección 4.2 — 5 tablas críticas) */}
      <section className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-6">
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-6 w-6 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
              Bitácora de Auditoría — Ley N.° 8968
            </h2>
            <p className="text-sm font-semibold text-[#475569]">
              Registro inmutable de acciones CREATE y UPDATE sobre las cinco tablas críticas.
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#EDF2EF]">
                <TableHead className="font-extrabold text-[#0F3D2E]">Fecha y Hora</TableHead>
                <TableHead className="font-extrabold text-[#0F3D2E]">Usuario / Rol</TableHead>
                <TableHead className="font-extrabold text-[#0F3D2E]">Tabla</TableHead>
                <TableHead className="font-extrabold text-[#0F3D2E]">Acción</TableHead>
                <TableHead className="font-extrabold text-[#0F3D2E]">Detalle</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditoria.slice(0, 6).map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="whitespace-nowrap font-mono text-xs font-bold text-[#334155]">
                    {log.fechaHora}
                  </TableCell>
                  <TableCell className="text-sm font-bold text-[#0F3D2E]">
                    {log.usuario}
                    <span className="block text-xs font-semibold text-[#475569]">
                      {log.rol.replace("_", " ")}
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-xs font-bold text-[#1B6B50]">
                    {log.tablaAfectada}
                  </TableCell>
                  <TableCell>
                    <span className="rounded-md bg-[#E8F3EE] px-2.5 py-1 text-xs font-extrabold text-[#0F3D2E]">
                      {log.accion}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-[#334155]">{log.detalle}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  );
}
