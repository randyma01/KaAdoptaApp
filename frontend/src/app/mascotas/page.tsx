"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, RotateCcw, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FichaMascotaCard } from "@/components/FichaMascotaCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import { calcularCompatibilidad } from "@/lib/matchmaking";

const PROVINCIAS = [
  "Todas",
  "San José",
  "Alajuela",
  "Cartago",
  "Heredia",
  "Guanacaste",
  "Puntarenas",
  "Limón",
];

export default function CatalogoMascotasPage() {
  const { mascotas, usuarioActual } = useKaAdopta();
  const [busqueda, setBusqueda] = useState("");
  const [especie, setEspecie] = useState("Todas");
  const [tamano, setTamano] = useState("Todos");
  const [edad, setEdad] = useState("Todas");
  const [provincia, setProvincia] = useState("Todas");
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  const filtradas = useMemo(() => {
    return mascotas.filter((m) => {
      const q = busqueda.trim().toLowerCase();
      if (
        q &&
        !`${m.nombre} ${m.raza} ${m.provincia} ${m.canton} ${m.entidadNombre}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      if (especie !== "Todas" && m.especie !== especie) return false;
      if (tamano !== "Todos" && m.tamano !== tamano) return false;
      if (edad !== "Todas" && m.categoriaEdad !== edad) return false;
      if (provincia !== "Todas" && m.provincia !== provincia) return false;
      if (soloDisponibles && m.estadoAdopcion !== "Disponible") return false;
      return true;
    });
  }, [mascotas, busqueda, especie, tamano, edad, provincia, soloDisponibles]);

  const limpiarFiltros = () => {
    setBusqueda("");
    setEspecie("Todas");
    setTamano("Todos");
    setEdad("Todas");
    setProvincia("Todas");
    setSoloDisponibles(false);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        <section className="page-header-mesh border-b border-slate-200/70 py-14">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-end lg:px-8">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9A5508]">
                Catálogo público certificado
              </p>
              <h1 className="mt-2 font-heading text-4xl font-extrabold text-[#0F172A] sm:text-5xl">
                Encuentra a tu <span className="text-gradient-brand">compañero ideal</span>
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-[#475569]">
                Filtra por especie, edad, tamaño y provincia en Costa Rica. Todas las fichas
                cuentan con respaldo sanitario veterinario.
              </p>
            </div>
            <Link
              href="/matchmaking"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#E5983B] to-[#D9821E] px-6 text-sm font-extrabold text-[#0F172A] shadow-sm transition-all hover:shadow-md"
            >
              <Sparkles className="mr-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Ordenar por mi afinidad
            </Link>
          </div>
        </section>

        <section
          aria-label="Filtros de búsqueda de mascotas"
          className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
        >
          <div className="apple-card rounded-3xl p-6">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              <div className="lg:col-span-2">
                <Label htmlFor="busqueda-mascota" className="text-sm font-extrabold text-[#0F3D2E]">
                  Buscar por nombre, raza o albergue
                </Label>
                <div className="relative mt-2">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-[#475569]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <Input
                    id="busqueda-mascota"
                    type="search"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Ej. Luna, Zaguate, Heredia..."
                    className="h-12 rounded-xl border-2 border-[#CBD5E1] pl-11 text-base"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="filtro-especie" className="text-sm font-extrabold text-[#0F3D2E]">
                  Especie
                </Label>
                <select
                  id="filtro-especie"
                  value={especie}
                  onChange={(e) => setEspecie(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold text-[#1E293B]"
                >
                  <option value="Todas">Todas</option>
                  <option value="Perro">Perro</option>
                  <option value="Gato">Gato</option>
                </select>
              </div>

              <div>
                <Label htmlFor="filtro-tamano" className="text-sm font-extrabold text-[#0F3D2E]">
                  Tamaño
                </Label>
                <select
                  id="filtro-tamano"
                  value={tamano}
                  onChange={(e) => setTamano(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold text-[#1E293B]"
                >
                  <option value="Todos">Todos</option>
                  <option value="Pequeño">Pequeño</option>
                  <option value="Mediano">Mediano</option>
                  <option value="Grande">Grande</option>
                </select>
              </div>

              <div>
                <Label htmlFor="filtro-edad" className="text-sm font-extrabold text-[#0F3D2E]">
                  Edad
                </Label>
                <select
                  id="filtro-edad"
                  value={edad}
                  onChange={(e) => setEdad(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold text-[#1E293B]"
                >
                  <option value="Todas">Todas</option>
                  <option value="Cachorro">Cachorro</option>
                  <option value="Adulto">Adulto</option>
                  <option value="Senior">Senior</option>
                </select>
              </div>

              <div>
                <Label htmlFor="filtro-provincia" className="text-sm font-extrabold text-[#0F3D2E]">
                  Provincia
                </Label>
                <select
                  id="filtro-provincia"
                  value={provincia}
                  onChange={(e) => setProvincia(e.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold text-[#1E293B]"
                >
                  {PROVINCIAS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4">
              <label className="inline-flex cursor-pointer items-center gap-3 text-base font-bold text-[#0F3D2E]">
                <input
                  type="checkbox"
                  checked={soloDisponibles}
                  onChange={(e) => setSoloDisponibles(e.target.checked)}
                  className="h-5 w-5 rounded border-2 border-[#1B6B50] accent-[#1B6B50]"
                />
                Mostrar únicamente mascotas disponibles para adopción inmediata
              </label>

              <div className="flex items-center gap-4">
                <p className="text-base font-bold text-[#334155]" aria-live="polite">
                  {filtradas.length} {filtradas.length === 1 ? "mascota encontrada" : "mascotas encontradas"}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={limpiarFiltros}
                  className="h-11 rounded-xl border-2 border-[#CBD5E1] font-bold text-[#1E293B]"
                >
                  <RotateCcw className="mr-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Limpiar
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {filtradas.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-white p-12 text-center">
              <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                No encontramos mascotas con esos filtros
              </h2>
              <p className="mt-2 text-base text-[#475569]">
                Prueba ampliar la provincia o limpiar los filtros para ver todo el catálogo
                acreditado.
              </p>
              <Button
                type="button"
                onClick={limpiarFiltros}
                className="mt-6 h-12 rounded-xl px-6 text-base font-extrabold"
              >
                Restablecer filtros
              </Button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtradas.map((mascota) => {
                const afinidad = calcularCompatibilidad(
                  mascota,
                  usuarioActual.perfilHogar
                ).puntaje;
                return (
                  <FichaMascotaCard
                    key={mascota.id}
                    mascota={mascota}
                    puntajeAfinidad={afinidad}
                  />
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
