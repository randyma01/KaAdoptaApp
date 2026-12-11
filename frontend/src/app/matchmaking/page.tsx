"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, AlertTriangle, Save } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FichaMascotaCard } from "@/components/FichaMascotaCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import { calcularCompatibilidad } from "@/lib/matchmaking";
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

export default function MatchmakingPage() {
  const { mascotas, usuarioActual, actualizarPerfilHogar } = useKaAdopta();
  const [perfil, setPerfil] = useState<PerfilHogar>(usuarioActual.perfilHogar);
  const [guardado, setGuardado] = useState(false);

  const resultados = useMemo(() => {
    return mascotas
      .filter((m) => m.estadoAdopcion !== "Adoptada")
      .map((m) => calcularCompatibilidad(m, perfil))
      .sort((a, b) => b.puntaje - a.puntaje);
  }, [mascotas, perfil]);

  const guardarEnPerfil = () => {
    actualizarPerfilHogar(perfil);
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        <section className="page-header-mesh border-b border-slate-200/70 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9A5508]">
              Motor de afinidad socioambiental
            </p>
            <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#0F172A] sm:text-5xl">
              Calcula tu <span className="text-gradient-brand">compatibilidad real</span>
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-[#475569]">
              Ajusta las características de tu hogar y observa en tiempo real qué mascotas se
              adaptan mejor a tu espacio, rutina y convivencia.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* PANEL DE EVALUACIÓN DEL HOGAR */}
            <aside className="lg:col-span-4">
              <div className="apple-card sticky top-24 rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5983B] text-[#0F172A]">
                    <Sparkles className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                    Tu Hogar
                  </h2>
                </div>

                <div className="mt-6 space-y-5">
                  <div>
                    <Label htmlFor="mm-vivienda" className="text-sm font-extrabold text-[#0F3D2E]">
                      Tipo de vivienda
                    </Label>
                    <select
                      id="mm-vivienda"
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
                    <Label htmlFor="mm-provincia" className="text-sm font-extrabold text-[#0F3D2E]">
                      Provincia en Costa Rica
                    </Label>
                    <select
                      id="mm-provincia"
                      value={perfil.provincia}
                      onChange={(e) =>
                        setPerfil({ ...perfil, provincia: e.target.value })
                      }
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
                    <Label htmlFor="mm-horas" className="text-sm font-extrabold text-[#0F3D2E]">
                      Horas disponibles al día: {perfil.horasDisponiblesDia} h
                    </Label>
                    <input
                      id="mm-horas"
                      type="range"
                      min={1}
                      max={10}
                      value={perfil.horasDisponiblesDia}
                      onChange={(e) =>
                        setPerfil({
                          ...perfil,
                          horasDisponiblesDia: Number(e.target.value),
                        })
                      }
                      className="mt-2 h-3 w-full cursor-pointer accent-[#1B6B50]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="mm-exp" className="text-sm font-extrabold text-[#0F3D2E]">
                      Experiencia previa con mascotas
                    </Label>
                    <select
                      id="mm-exp"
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

                  <div className="space-y-3 pt-1">
                    <label className="flex cursor-pointer items-center gap-3 text-base font-bold text-[#1E293B]">
                      <input
                        type="checkbox"
                        checked={perfil.patioCercado}
                        onChange={(e) =>
                          setPerfil({ ...perfil, patioCercado: e.target.checked })
                        }
                        className="h-5 w-5 accent-[#1B6B50]"
                      />
                      Cuento con patio o perímetro cercado
                    </label>

                    <label className="flex cursor-pointer items-center gap-3 text-base font-bold text-[#1E293B]">
                      <input
                        type="checkbox"
                        checked={perfil.tieneNinos}
                        onChange={(e) =>
                          setPerfil({ ...perfil, tieneNinos: e.target.checked })
                        }
                        className="h-5 w-5 accent-[#1B6B50]"
                      />
                      Conviven niños pequeños en casa
                    </label>

                    <label className="flex cursor-pointer items-center gap-3 text-base font-bold text-[#1E293B]">
                      <input
                        type="checkbox"
                        checked={perfil.tieneOtrasMascotas}
                        onChange={(e) =>
                          setPerfil({
                            ...perfil,
                            tieneOtrasMascotas: e.target.checked,
                          })
                        }
                        className="h-5 w-5 accent-[#1B6B50]"
                      />
                      Ya convivo con otras mascotas
                    </label>
                  </div>

                  <Button
                    type="button"
                    onClick={guardarEnPerfil}
                    className="h-12 w-full rounded-xl text-base font-extrabold"
                  >
                    <Save className="mr-2 h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    {guardado ? "Perfil del hogar actualizado" : "Guardar en mi perfil"}
                  </Button>
                </div>
              </div>
            </aside>

            {/* RESULTADOS ORDENADOS POR COMPATIBILIDAD */}
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-2xl bg-[#E8F3EE] p-6 border-2 border-[#1B6B50]/25">
                <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                  Ranking de compatibilidad en vivo ({resultados.length} mascotas)
                </h2>
                <p className="mt-1 text-base text-[#334155]">
                  Ordenadas de mayor a menor afinidad según tu hogar en {perfil.provincia}.
                </p>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {resultados.map((res) => (
                  <div key={res.mascota.id} className="flex flex-col gap-3">
                    <FichaMascotaCard
                      mascota={res.mascota}
                      puntajeAfinidad={res.puntaje}
                    />
                    <div className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-5">
                      <div className="flex items-center justify-between text-sm font-extrabold text-[#0F3D2E]">
                        <span>Nivel: {res.nivel}</span>
                        <span>{res.puntaje} / 100</span>
                      </div>
                      <Progress
                        value={res.puntaje}
                        aria-label={`Compatibilidad de ${res.mascota.nombre}: ${res.puntaje} por ciento`}
                        className="mt-2 h-3 bg-[#E2E8F0]"
                      />
                      <ul className="mt-3 space-y-1.5 text-sm text-[#334155]">
                        {res.razones.slice(0, 2).map((r) => (
                          <li key={r} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" strokeWidth={2} aria-hidden="true" />
                            <span>{r}</span>
                          </li>
                        ))}
                        {res.advertencias.map((adv) => (
                          <li key={adv} className="flex items-start gap-2 font-semibold text-[#9A5508]">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" strokeWidth={2} aria-hidden="true" />
                            <span>{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link
                  href="/dashboard/perfil"
                  className="inline-flex h-12 items-center justify-center rounded-xl border-2 border-[#1B6B50] px-8 text-base font-extrabold text-[#0F3D2E] transition-colors hover:bg-[#1B6B50] hover:text-white"
                >
                  Editar perfil completo en Dashboard
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
