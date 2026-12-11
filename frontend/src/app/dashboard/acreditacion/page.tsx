"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, XCircle, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import type { EntidadAcreditada } from "@/types/kaadopta";

const PROVINCIAS = [
  "San José",
  "Alajuela",
  "Cartago",
  "Heredia",
  "Guanacaste",
  "Puntarenas",
  "Limón",
];

export default function AcreditacionPage() {
  const {
    entidades,
    usuarioActual,
    registrarEntidad,
    actualizarEstadoEntidad,
  } = useKaAdopta();

  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState<EntidadAcreditada["tipo"]>("Organizacion_Albergue");
  const [identificacionLegal, setIdentificacionLegal] = useState("");
  const [responsable, setResponsable] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [provincia, setProvincia] = useState("San José");
  const [canton, setCanton] = useState("");
  const [enviado, setEnviado] = useState(false);

  const esAdmin = usuarioActual.rol === "Administrador";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registrarEntidad({
      nombre: nombre.trim(),
      tipo,
      identificacionLegal: identificacionLegal.trim(),
      responsable: responsable.trim(),
      correo: correo.trim(),
      telefono: telefono.trim(),
      provincia,
      canton: canton.trim(),
    });
    setNombre("");
    setIdentificacionLegal("");
    setResponsable("");
    setCorreo("");
    setTelefono("");
    setCanton("");
    setEnviado(true);
    setTimeout(() => setEnviado(false), 3500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
            <Building2 className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
              Registro y acreditación de albergues y veterinarias
            </p>
            <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
              Entidades Acreditadas
            </h1>
          </div>
        </div>
        {!esAdmin && (
          <p className="rounded-xl border-2 border-[#E5983B] bg-[#FDF3E3] px-4 py-2 text-sm font-bold text-[#0F172A]">
            Cambia al rol <strong>Administrador</strong> arriba para aprobar o rechazar entidades.
          </p>
        )}
      </div>

      {/* LISTA DE ENTIDADES */}
      <div className="grid gap-5 md:grid-cols-2">
        {entidades.map((ent) => (
          <article
            key={ent.id}
            className="flex flex-col justify-between rounded-2xl border-2 border-[#CBD5E1] bg-white p-6 shadow-sm"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className="rounded-lg bg-[#E8F3EE] px-3 py-1 text-xs font-extrabold text-[#0F3D2E]">
                  {ent.tipo === "Clinica_Veterinaria"
                    ? "Clínica Veterinaria"
                    : "Organización / Albergue"}
                </span>
                <span
                  className={`rounded-lg px-3 py-1 text-xs font-extrabold uppercase ${
                    ent.estado === "Acreditada"
                      ? "bg-[#15803D] text-white"
                      : ent.estado === "Pendiente"
                        ? "bg-[#E5983B] text-[#0F172A]"
                        : "bg-[#DC2626] text-white"
                  }`}
                >
                  {ent.estado}
                </span>
              </div>

              <h2 className="mt-3 font-heading text-xl font-extrabold text-[#0F3D2E]">
                {ent.nombre}
              </h2>
              <p className="mt-1 text-sm font-bold text-[#475569]">
                Cédula jurídica / CMV: {ent.identificacionLegal}
              </p>
              <p className="mt-1 text-sm text-[#334155]">
                Responsable: <strong>{ent.responsable}</strong> · {ent.canton}, {ent.provincia}
              </p>
              <p className="mt-2 rounded-xl bg-[#F8FAF9] p-3 text-sm text-[#334155]">
                {ent.notasValidacion}
              </p>
            </div>

            {esAdmin && (
              <div className="mt-5 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-4">
                <Button
                  type="button"
                  aria-label={`Acreditar a ${ent.nombre}`}
                  onClick={() =>
                    actualizarEstadoEntidad(
                      ent.id,
                      "Acreditada",
                      "Documentación legal y sanitaria verificada por Administración."
                    )
                  }
                  className="h-11 flex-1 rounded-xl font-extrabold"
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  Acreditar
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  aria-label={`Rechazar acreditación de ${ent.nombre}`}
                  onClick={() =>
                    actualizarEstadoEntidad(
                      ent.id,
                      "Rechazada",
                      "Falta adjuntar personería jurídica vigente o regencia CMV."
                    )
                  }
                  className="h-11 flex-1 rounded-xl border-2 border-[#DC2626] font-extrabold text-[#DC2626] hover:bg-[#FEF2F2]"
                >
                  <XCircle className="mr-2 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  Rechazar
                </Button>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* FORMULARIO DE REGISTRO DE NUEVA ENTIDAD */}
      <section className="rounded-2xl border-2 border-[#1B6B50] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <PlusCircle className="h-6 w-6 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
          <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
            Solicitar acreditación de nuevo albergue o clínica
          </h2>
        </div>

        {enviado && (
          <Alert className="mt-4 border-2 border-[#16A34A] bg-[#E8F3EE]">
            <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
            <AlertTitle className="font-heading text-lg font-extrabold text-[#0F3D2E]">
              Solicitud de acreditación registrada
            </AlertTitle>
            <AlertDescription className="text-base text-[#1E293B]">
              Quedó en estado Pendiente y se registró el evento en la bitácora de auditoría.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="ent-nombre" className="text-sm font-extrabold text-[#0F3D2E]">
              Nombre de la organización o clínica
            </Label>
            <Input
              id="ent-nombre"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Albergue Huellas de Cartago"
              className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
            />
          </div>

          <div>
            <Label htmlFor="ent-tipo" className="text-sm font-extrabold text-[#0F3D2E]">
              Tipo de entidad
            </Label>
            <select
              id="ent-tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value as EntidadAcreditada["tipo"])}
              className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
            >
              <option value="Organizacion_Albergue">Organización / Albergue</option>
              <option value="Clinica_Veterinaria">Clínica Veterinaria</option>
            </select>
          </div>

          <div>
            <Label htmlFor="ent-legal" className="text-sm font-extrabold text-[#0F3D2E]">
              Cédula jurídica o código CMV
            </Label>
            <Input
              id="ent-legal"
              required
              value={identificacionLegal}
              onChange={(e) => setIdentificacionLegal(e.target.value)}
              placeholder="3-002-XXXXXX o CMV-XXXX"
              className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
            />
          </div>

          <div>
            <Label htmlFor="ent-resp" className="text-sm font-extrabold text-[#0F3D2E]">
              Persona responsable / Regente
            </Label>
            <Input
              id="ent-resp"
              required
              value={responsable}
              onChange={(e) => setResponsable(e.target.value)}
              placeholder="Nombre completo"
              className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
            />
          </div>

          <div>
            <Label htmlFor="ent-correo" className="text-sm font-extrabold text-[#0F3D2E]">
              Correo institucional
            </Label>
            <Input
              id="ent-correo"
              type="email"
              required
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="contacto@entidad.cr"
              className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
            />
          </div>

          <div>
            <Label htmlFor="ent-tel" className="text-sm font-extrabold text-[#0F3D2E]">
              Teléfono
            </Label>
            <Input
              id="ent-tel"
              required
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="2250-0000"
              className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
            />
          </div>

          <div>
            <Label htmlFor="ent-prov" className="text-sm font-extrabold text-[#0F3D2E]">
              Provincia
            </Label>
            <select
              id="ent-prov"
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
            <Label htmlFor="ent-canton" className="text-sm font-extrabold text-[#0F3D2E]">
              Cantón
            </Label>
            <Input
              id="ent-canton"
              required
              value={canton}
              onChange={(e) => setCanton(e.target.value)}
              placeholder="Ej. Cartago"
              className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
            />
          </div>

          <div className="sm:col-span-2">
            <Button
              type="submit"
              className="h-14 w-full rounded-xl text-lg font-extrabold"
            >
              Enviar solicitud de acreditación institucional
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
