"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  MapPin,
  Share2,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  HeartHandshake,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import { calcularCompatibilidad } from "@/lib/matchmaking";

export function MascotaDetalleClient({ slug }: { slug: string }) {
  const { mascotas, usuarioActual, enviarSolicitudAdopcion } = useKaAdopta();
  const mascota = mascotas.find((m) => m.slug === slug);

  const [motivo, setMotivo] = useState("");
  const [compromiso, setCompromiso] = useState(true);
  const [codigoCreado, setCodigoCreado] = useState<string | null>(null);
  const [copiado, setCopiado] = useState(false);

  if (!mascota) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main id="contenido-principal" tabIndex={-1} className="mx-auto max-w-3xl flex-1 px-4 py-20 text-center">
          <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
            Mascota no encontrada
          </h1>
          <p className="mt-3 text-lg text-[#475569]">
            La ficha solicitada no existe o fue removida del catálogo.
          </p>
          <Link
            href="/mascotas"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#1B6B50] via-[#175D45] to-[#0F3D2E] px-6 font-extrabold text-white shadow-sm transition-all hover:shadow-md"
          >
            Volver al catálogo
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const afinidad = calcularCompatibilidad(mascota, usuarioActual.perfilHogar);

  const copiarEnlace = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compromiso || motivo.trim().length < 15) return;
    const creada = enviarSolicitudAdopcion({
      mascotaId: mascota.id,
      motivoAdopcion: motivo.trim(),
      puntajeAfinidad: afinidad.puntaje,
      compromisoLey7451: compromiso,
    });
    setCodigoCreado(creada.codigoTrazabilidad);
    setMotivo("");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/mascotas"
          className="inline-flex items-center gap-2 text-base font-extrabold text-[#1B6B50] hover:underline"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          Volver al catálogo público
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12">
          {/* COLUMNA IZQUIERDA: FOTO + FICHA SANITARIA + OPEN GRAPH SHARE */}
          <div className="space-y-6 lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-[#1B6B50] bg-[#EDF2EF] shadow-lg">
              <Image
                src={mascota.imagen}
                alt={`Fotografía oficial de ${mascota.nombre}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute left-5 top-5 rounded-xl bg-[#0F3D2E] px-4 py-2 text-base font-extrabold text-[#F5C27B] shadow-md">
                {mascota.estadoAdopcion}
              </div>
            </div>

            {/* BARRA COMPARTIR OPEN GRAPH (HU-06) */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#CBD5E1] bg-white p-5">
              <div>
                <p className="font-heading text-lg font-extrabold text-[#0F3D2E]">
                  Difusión social verificada
                </p>
                <p className="text-sm text-[#475569]">
                  Comparte esta ficha con vista previa oficial en WhatsApp, Facebook o Telegram.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={copiarEnlace}
                  className="h-11 rounded-xl border-2 border-[#1B6B50] font-extrabold text-[#0F3D2E]"
                >
                  <Copy className="mr-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  {copiado ? "Enlace copiado" : "Copiar enlace"}
                </Button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Conoce a ${mascota.nombre} en adopción responsable en KàAdopta Costa Rica (${mascota.canton}, ${mascota.provincia})`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#1B6B50] via-[#175D45] to-[#0F3D2E] px-4 text-sm font-extrabold text-white shadow-sm transition-all hover:shadow-md"
                >
                  <Share2 className="mr-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* FICHA SANITARIA CERTIFICADA */}
            <div className="rounded-2xl border-2 border-[#1B6B50] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F3EE] text-[#1B6B50]">
                  <Stethoscope className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                    Ficha Sanitaria Certificada
                  </h2>
                  <p className="text-sm font-semibold text-[#475569]">
                    {mascota.fichaSanitaria.clinicaCertificadora} · Certificada el{" "}
                    {mascota.fichaSanitaria.fechaCertificacion}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-[#E8F3EE] p-4">
                  <Syringe className="h-5 w-5 text-[#16A34A]" strokeWidth={1.75} aria-hidden="true" />
                  <p className="mt-2 text-base font-extrabold text-[#0F3D2E]">
                    {mascota.fichaSanitaria.vacunado ? "Vacunación al día" : "Pendiente"}
                  </p>
                </div>
                <div className="rounded-xl bg-[#E8F3EE] p-4">
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A]" strokeWidth={1.75} aria-hidden="true" />
                  <p className="mt-2 text-base font-extrabold text-[#0F3D2E]">
                    {mascota.fichaSanitaria.castrado ? "Castración certificada" : "Pendiente"}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FDF3E3] p-4">
                  <ShieldCheck className="h-5 w-5 text-[#9A5508]" strokeWidth={1.75} aria-hidden="true" />
                  <p className="mt-2 text-sm font-extrabold text-[#0F172A]">
                    Microchip: {mascota.fichaSanitaria.microchip}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base text-[#334155]">
                <strong>Observaciones médicas:</strong> {mascota.fichaSanitaria.observaciones}
              </p>
            </div>
          </div>

          {/* COLUMNA DERECHA: RESUMEN + AFINIDAD + SOLICITUD FORMAL (HU-09) */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-6 sm:p-8">
              <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
                {mascota.entidadNombre}
              </p>
              <h1 className="mt-1 font-heading text-4xl font-extrabold text-[#0F3D2E]">
                {mascota.nombre}
              </h1>
              <p className="mt-1 text-lg font-bold text-[#475569]">
                {mascota.raza} · {mascota.edadEtiqueta}
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold text-[#1E293B]">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F5F3] px-3 py-1.5">
                  <MapPin className="h-4 w-4 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
                  {mascota.canton}, {mascota.provincia}
                </span>
                <span className="rounded-lg bg-[#F1F5F3] px-3 py-1.5">
                  Tamaño {mascota.tamano} ({mascota.pesoKg} kg)
                </span>
                <span className="rounded-lg bg-[#F1F5F3] px-3 py-1.5">
                  Energía {mascota.energia}
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#334155]">
                {mascota.descripcion}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {mascota.historia}
              </p>
            </div>

            {/* TARJETA DE AFINIDAD CON EL PERFIL ACTUAL */}
            <div className="rounded-2xl bg-[#0F3D2E] p-6 text-white">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#F5C27B]">
                    Compatibilidad con tu hogar
                  </p>
                  <p className="mt-1 font-heading text-3xl font-extrabold text-white">
                    {afinidad.puntaje} % · {afinidad.nivel}
                  </p>
                </div>
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E5983B] text-[#0F172A]">
                  <Sparkles className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#E2EFEA]">
                {afinidad.razones.slice(0, 3).map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C27B]" strokeWidth={2} aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FORMULARIO DE SOLICITUD FORMAL DE ADOPCIÓN (HU-09) */}
            <div className="rounded-2xl border-2 border-[#1B6B50] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <HeartHandshake className="h-7 w-7 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                  Solicitar Adopción Formal
                </h2>
              </div>

              {codigoCreado ? (
                <Alert className="mt-5 border-2 border-[#16A34A] bg-[#E8F3EE]">
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
                  <AlertTitle className="font-heading text-lg font-extrabold text-[#0F3D2E]">
                    Solicitud registrada con código {codigoCreado}
                  </AlertTitle>
                  <AlertDescription className="mt-2 text-base text-[#1E293B]">
                    El albergue {mascota.entidadNombre} ya recibió tu solicitud y tu puntaje de
                    afinidad ({afinidad.puntaje} %). Puedes dar seguimiento en el Dashboard.
                    <div className="mt-4">
                      <Link
                        href="/dashboard/solicitudes"
                        className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#1B6B50] via-[#175D45] to-[#0F3D2E] px-5 text-sm font-extrabold text-white shadow-sm transition-all hover:shadow-md"
                      >
                        Ver mis solicitudes
                      </Link>
                    </div>
                  </AlertDescription>
                </Alert>
              ) : mascota.estadoAdopcion === "Adoptada" ? (
                <p className="mt-4 rounded-xl bg-[#F1F5F3] p-4 text-base font-bold text-[#334155]">
                  {mascota.nombre} ya fue adoptada formalmente y se encuentra en seguimiento
                  post-adopción.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-5">
                  <div className="rounded-xl bg-[#F8FAF9] p-4 text-sm font-semibold text-[#334155]">
                    Solicitante activo: <strong>{usuarioActual.nombre}</strong> (
                    {usuarioActual.cedula}) · {usuarioActual.perfilHogar.canton},{" "}
                    {usuarioActual.perfilHogar.provincia}
                  </div>

                  <div>
                    <Label htmlFor="motivo-adopcion" className="text-base font-extrabold text-[#0F3D2E]">
                      ¿Por qué deseas adoptar a {mascota.nombre}? (mínimo 15 caracteres)
                    </Label>
                    <Textarea
                      id="motivo-adopcion"
                      required
                      minLength={15}
                      rows={4}
                      value={motivo}
                      onChange={(e) => setMotivo(e.target.value)}
                      placeholder="Describe tu rutina diaria, espacio disponible y compromiso de cuidado..."
                      className="mt-2 rounded-xl border-2 border-[#CBD5E1] text-base"
                    />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-[#E5983B] bg-[#FDF3E3]/60 p-4 text-sm font-semibold text-[#1E293B]">
                    <input
                      type="checkbox"
                      required
                      checked={compromiso}
                      onChange={(e) => setCompromiso(e.target.checked)}
                      className="mt-1 h-5 w-5 accent-[#1B6B50]"
                    />
                    <span>
                      Acepto el compromiso de tenencia responsable conforme a la{" "}
                      <strong>Ley N.° 7451</strong> y los seguimientos post-adopción a 30, 90 y
                      180 días.
                    </span>
                  </label>

                  <Button
                    type="submit"
                    className="h-14 w-full rounded-xl text-lg font-extrabold"
                  >
                    Enviar solicitud formal de adopción
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
