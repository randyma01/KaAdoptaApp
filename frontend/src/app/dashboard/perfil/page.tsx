"use client";

import React, { useState } from "react";
import { CheckCircle2, Save, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import type { PerfilHogar } from "@/types/kaadopta";

const PROVINCIAS = [
  "San José",
  "Alajuela",
  "Cartago",
  "Heredia",
  "Guanacaste",
  "Puntarenas",
  "Limón",
];

export default function PerfilHogarPage() {
  const { usuarioActual, actualizarPerfilHogar } = useKaAdopta();
  const [perfil, setPerfil] = useState<PerfilHogar>(usuarioActual.perfilHogar);
  const [guardado, setGuardado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    actualizarPerfilHogar(perfil);
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
          <UserCog className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
            Consulta y actualización de perfil y hogar
          </p>
          <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
            Perfil Socioambiental del Adoptante
          </h1>
        </div>
      </div>

      {guardado && (
        <Alert className="border-2 border-[#16A34A] bg-[#E8F3EE]">
          <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
          <AlertTitle className="font-heading text-lg font-extrabold text-[#0F3D2E]">
            Cambios guardados correctamente
          </AlertTitle>
          <AlertDescription className="text-base text-[#1E293B]">
            El motor de afinidad y tus nuevas solicitudes usarán de inmediato estos datos del
            hogar.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-6 lg:col-span-4">
          <h2 className="font-heading text-xl font-extrabold text-[#0F3D2E]">
            Identidad verificada
          </h2>
          <dl className="mt-4 space-y-3 text-base">
            <div>
              <dt className="text-xs font-extrabold uppercase text-[#64748B]">Nombre completo</dt>
              <dd className="font-bold text-[#0F3D2E]">{usuarioActual.nombre}</dd>
            </div>
            <div>
              <dt className="text-xs font-extrabold uppercase text-[#64748B]">Cédula</dt>
              <dd className="font-bold text-[#0F3D2E]">{usuarioActual.cedula}</dd>
            </div>
            <div>
              <dt className="text-xs font-extrabold uppercase text-[#64748B]">Correo</dt>
              <dd className="font-bold text-[#0F3D2E]">{usuarioActual.correo}</dd>
            </div>
            <div>
              <dt className="text-xs font-extrabold uppercase text-[#64748B]">Rol RBAC</dt>
              <dd className="inline-block rounded-lg bg-[#E8F3EE] px-3 py-1 text-sm font-extrabold text-[#0F3D2E]">
                {usuarioActual.rol.replace("_", " ")}
              </dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border-2 border-[#1B6B50] bg-white p-6 sm:p-8 lg:col-span-8"
        >
          <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
            Características del hogar
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="pf-vivienda" className="text-base font-extrabold text-[#0F3D2E]">
                Tipo de vivienda
              </Label>
              <select
                id="pf-vivienda"
                value={perfil.tipoVivienda}
                onChange={(e) =>
                  setPerfil({
                    ...perfil,
                    tipoVivienda: e.target.value as PerfilHogar["tipoVivienda"],
                  })
                }
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                <option value="Casa con patio">Casa con patio</option>
                <option value="Casa sin patio">Casa sin patio</option>
                <option value="Apartamento">Apartamento</option>
                <option value="Finca / Zona rural">Finca / Zona rural</option>
              </select>
            </div>

            <div>
              <Label htmlFor="pf-exp" className="text-base font-extrabold text-[#0F3D2E]">
                Experiencia con mascotas
              </Label>
              <select
                id="pf-exp"
                value={perfil.experiencia}
                onChange={(e) =>
                  setPerfil({
                    ...perfil,
                    experiencia: e.target.value as PerfilHogar["experiencia"],
                  })
                }
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                <option value="Principiante">Principiante</option>
                <option value="Intermedia">Intermedia</option>
                <option value="Avanzada">Avanzada</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <Label htmlFor="pf-prov" className="text-base font-extrabold text-[#0F3D2E]">
                Provincia
              </Label>
              <select
                id="pf-prov"
                value={perfil.provincia}
                onChange={(e) => setPerfil({ ...perfil, provincia: e.target.value })}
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
              <Label htmlFor="pf-canton" className="text-base font-extrabold text-[#0F3D2E]">
                Cantón
              </Label>
              <Input
                id="pf-canton"
                value={perfil.canton}
                onChange={(e) => setPerfil({ ...perfil, canton: e.target.value })}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pf-tel" className="text-base font-extrabold text-[#0F3D2E]">
                Teléfono
              </Label>
              <Input
                id="pf-tel"
                value={perfil.telefono}
                onChange={(e) => setPerfil({ ...perfil, telefono: e.target.value })}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="pf-horas" className="text-base font-extrabold text-[#0F3D2E]">
              Horas disponibles por día para cuidado y paseos: {perfil.horasDisponiblesDia} horas
            </Label>
            <input
              id="pf-horas"
              type="range"
              min={1}
              max={12}
              value={perfil.horasDisponiblesDia}
              onChange={(e) =>
                setPerfil({ ...perfil, horasDisponiblesDia: Number(e.target.value) })
              }
              className="mt-2 h-3 w-full cursor-pointer accent-[#1B6B50]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-[#CBD5E1] p-4 text-sm font-bold text-[#1E293B]">
              <input
                type="checkbox"
                checked={perfil.patioCercado}
                onChange={(e) => setPerfil({ ...perfil, patioCercado: e.target.checked })}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Patio cercado
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-[#CBD5E1] p-4 text-sm font-bold text-[#1E293B]">
              <input
                type="checkbox"
                checked={perfil.tieneNinos}
                onChange={(e) => setPerfil({ ...perfil, tieneNinos: e.target.checked })}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Hay niños
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-[#CBD5E1] p-4 text-sm font-bold text-[#1E293B]">
              <input
                type="checkbox"
                checked={perfil.tieneOtrasMascotas}
                onChange={(e) =>
                  setPerfil({ ...perfil, tieneOtrasMascotas: e.target.checked })
                }
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Otras mascotas
            </label>
          </div>

          <Button
            type="submit"
            className="h-14 w-full rounded-xl text-lg font-extrabold"
          >
            <Save className="mr-2 h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            Guardar perfil socioambiental
          </Button>
        </form>
      </div>
    </div>
  );
}
