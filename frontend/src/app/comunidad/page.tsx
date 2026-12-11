"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Calendar,
  MapPin,
  Megaphone,
  CheckCircle2,
  Send,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import type { ReporteAbandono } from "@/types/kaadopta";

const PROVINCIAS = [
  "San José",
  "Alajuela",
  "Cartago",
  "Heredia",
  "Guanacaste",
  "Puntarenas",
  "Limón",
];

export default function ComunidadPage() {
  const { campanas, reportes, usuarioActual, crearReporteAbandono } = useKaAdopta();
  const [tipo, setTipo] = useState<ReporteAbandono["tipo"]>("Abandono en vía pública");
  const [urgencia, setUrgencia] = useState<ReporteAbandono["urgencia"]>("Media");
  const [provincia, setProvincia] = useState("San José");
  const [canton, setCanton] = useState("");
  const [ubicacionExacta, setUbicacionExacta] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [codigoReporte, setCodigoReporte] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canton.trim() || !ubicacionExacta.trim() || !descripcion.trim()) return;
    const creado = crearReporteAbandono({
      tipo,
      urgencia,
      provincia,
      canton: canton.trim(),
      ubicacionExacta: ubicacionExacta.trim(),
      descripcion: descripcion.trim(),
      reportadoPor: usuarioActual.nombre,
    });
    setCodigoReporte(creado.codigo);
    setCanton("");
    setUbicacionExacta("");
    setDescripcion("");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        <section className="page-header-mesh border-b border-slate-200/70 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9A5508]">
              Soporte, prevención y bienestar animal
            </p>
            <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#0F172A] sm:text-5xl">
              Campañas acreditadas y <span className="text-gradient-brand">reportes ciudadanos</span>
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-[#475569]">
              Participa en jornadas de castración y educación, o reporta situaciones de
              abandono para alertar a las organizaciones acreditadas en Costa Rica.
            </p>
          </div>
        </section>

        {/* CAMPAÑAS DE BIENESTAR ANIMAL */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Megaphone className="h-7 w-7 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
            <h2 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
              Próximas campañas de bienestar animal
            </h2>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {campanas.map((camp) => (
              <article
                key={camp.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#CBD5E1] bg-white p-6 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-lg bg-[#FDF3E3] px-3 py-1 text-sm font-extrabold text-[#9A5508]">
                    {camp.categoria}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-extrabold text-[#0F3D2E]">
                    {camp.titulo}
                  </h3>
                  <p className="mt-2 text-base text-[#334155]">{camp.descripcion}</p>
                </div>

                <div className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4 text-sm font-bold text-[#334155]">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
                    Fecha: {camp.fecha} · {camp.cuposDisponibles} cupos
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
                    {camp.lugar} ({camp.provincia})
                  </p>
                  <p className="text-xs text-[#475569]">Organiza: {camp.organizador}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* REPORTES DE ABANDONO / MALTRATO */}
        <section className="border-t-2 border-[#CBD5E1] bg-white py-12">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-7 w-7 text-[#DC2626]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
                  Reportar abandono o riesgo
                </h2>
              </div>
              <p className="mt-2 text-base text-[#475569]">
                Los reportes se canalizan a albergues acreditados de la provincia para
                coordinar rescate o atención conforme a la Ley N.° 7451.
              </p>

              {codigoReporte && (
                <Alert className="mt-5 border-2 border-[#16A34A] bg-[#E8F3EE]">
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                  <AlertTitle className="font-heading text-lg font-extrabold text-[#0F3D2E]">
                    Reporte registrado: {codigoReporte}
                  </AlertTitle>
                  <AlertDescription className="text-base text-[#1E293B]">
                    El reporte ya aparece en la lista pública y en el panel de atención del
                    equipo administrador.
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5 rounded-2xl border-2 border-[#CBD5E1] bg-[#F8FAF9] p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="rep-tipo" className="text-sm font-extrabold text-[#0F3D2E]">
                      Tipo de reporte
                    </Label>
                    <select
                      id="rep-tipo"
                      value={tipo}
                      onChange={(e) => setTipo(e.target.value as ReporteAbandono["tipo"])}
                      className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
                    >
                      <option value="Abandono en vía pública">Abandono en vía pública</option>
                      <option value="Camada en riesgo">Camada en riesgo</option>
                      <option value="Animal herido">Animal herido</option>
                      <option value="Maltrato o negligencia">Maltrato o negligencia</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="rep-urgencia" className="text-sm font-extrabold text-[#0F3D2E]">
                      Nivel de urgencia
                    </Label>
                    <select
                      id="rep-urgencia"
                      value={urgencia}
                      onChange={(e) => setUrgencia(e.target.value as ReporteAbandono["urgencia"])}
                      className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
                    >
                      <option value="Alta">Alta (requiere rescate inmediato)</option>
                      <option value="Media">Media</option>
                      <option value="Baja">Baja</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="rep-prov" className="text-sm font-extrabold text-[#0F3D2E]">
                      Provincia
                    </Label>
                    <select
                      id="rep-prov"
                      value={provincia}
                      onChange={(e) => setProvincia(e.target.value)}
                      className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
                    >
                      {PROVINCIAS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="rep-canton" className="text-sm font-extrabold text-[#0F3D2E]">
                      Cantón
                    </Label>
                    <Input
                      id="rep-canton"
                      required
                      value={canton}
                      onChange={(e) => setCanton(e.target.value)}
                      placeholder="Ej. Curridabat"
                      className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] bg-white text-base"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="rep-ubic" className="text-sm font-extrabold text-[#0F3D2E]">
                    Señas exactas de ubicación
                  </Label>
                  <Input
                    id="rep-ubic"
                    required
                    value={ubicacionExacta}
                    onChange={(e) => setUbicacionExacta(e.target.value)}
                    placeholder="Ej. 100 metros norte de la escuela central..."
                    className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] bg-white text-base"
                  />
                </div>

                <div>
                  <Label htmlFor="rep-desc" className="text-sm font-extrabold text-[#0F3D2E]">
                    Descripción del caso
                  </Label>
                  <Textarea
                    id="rep-desc"
                    required
                    rows={3}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder="Describe el estado del animal y referencias útiles para el albergue..."
                    className="mt-2 rounded-xl border-2 border-[#CBD5E1] bg-white text-base"
                  />
                </div>

                <Button
                  type="submit"
                  className="h-14 w-full rounded-xl text-lg font-extrabold"
                >
                  <Send className="mr-2 h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  Enviar reporte ciudadano
                </Button>
              </form>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
                Reportes activos ({reportes.length})
              </h2>
              <div className="mt-6 space-y-4">
                {reportes.map((rep) => (
                  <article
                    key={rep.id}
                    className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-heading text-lg font-extrabold text-[#0F3D2E]">
                        {rep.codigo} · {rep.tipo}
                      </span>
                      <span
                        className={`rounded-lg px-3 py-1 text-xs font-extrabold uppercase ${
                          rep.urgencia === "Alta"
                            ? "bg-[#DC2626] text-white"
                            : rep.urgencia === "Media"
                              ? "bg-[#E5983B] text-[#0F172A]"
                              : "bg-[#E8F3EE] text-[#0F3D2E]"
                        }`}
                      >
                        Urgencia {rep.urgencia} · {rep.estado}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-[#475569]">
                      {rep.canton}, {rep.provincia} — {rep.ubicacionExacta}
                    </p>
                    <p className="mt-2 text-base text-[#334155]">{rep.descripcion}</p>
                    <p className="mt-3 text-xs font-semibold text-[#64748B]">
                      Reportado el {rep.fecha} por {rep.reportadoPor}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
