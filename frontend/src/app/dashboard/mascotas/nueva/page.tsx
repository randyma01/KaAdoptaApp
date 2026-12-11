"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlusCircle, CheckCircle2, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import type {
  CategoriaEdad,
  Especie,
  ExperienciaMascotas,
  NivelEnergia,
  Tamano,
} from "@/types/kaadopta";

const PROVINCIAS = [
  "San José",
  "Alajuela",
  "Cartago",
  "Heredia",
  "Guanacaste",
  "Puntarenas",
  "Limón",
];

const FOTOS_GALERIA = [
  { label: "Perro dorado (CC BY — Openverse)", path: "https://live.staticflickr.com/2873/12874964595_b0e6331b3a_b.jpg" },
  { label: "Gato atigrado (Dominio Público — Openverse)", path: "https://live.staticflickr.com/65535/55501216599_06712f0848_b.jpg" },
  { label: "Perro café mestizo (CC0 — Openverse)", path: "https://live.staticflickr.com/568/20897835243_25b8d15a52_b.jpg" },
  { label: "Gato blanco y gris (CC BY — Openverse)", path: "https://live.staticflickr.com/8465/8106668154_2d44625fb5_b.jpg" },
  { label: "Pastor mestizo (CC BY — Wikimedia Commons)", path: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Deutscher_Sch%C3%A4ferhund-_portrait.JPG" },
  { label: "Cachorro pequeño (CC BY — Openverse)", path: "https://live.staticflickr.com/4002/4259821382_f09a2806ec_b.jpg" },
];

export default function NuevaMascotaPage() {
  const { agregarMascota } = useKaAdopta();
  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState<Especie>("Perro");
  const [raza, setRaza] = useState("Zaguate Costarricense");
  const [edadMeses, setEdadMeses] = useState(12);
  const [tamano, setTamano] = useState<Tamano>("Mediano");
  const [sexo, setSexo] = useState<"Hembra" | "Macho">("Hembra");
  const [pesoKg, setPesoKg] = useState(12);
  const [provincia, setProvincia] = useState("Heredia");
  const [canton, setCanton] = useState("Santa Bárbara");
  const [energia, setEnergia] = useState<NivelEnergia>("Media");
  const [experiencia, setExperiencia] = useState<ExperienciaMascotas>("Principiante");
  const [imagen, setImagen] = useState(FOTOS_GALERIA[0].path);
  const [descripcion, setDescripcion] = useState("");
  const [historia, setHistoria] = useState("");
  const [microchip, setMicrochip] = useState("CR-900118002451099");
  const [clinica, setClinica] = useState("Clínica Veterinaria Escazú Integral");
  const [observaciones, setObservaciones] = useState("Vacunación y desparasitación al día.");
  const [vacunado, setVacunado] = useState(true);
  const [castrado, setCastrado] = useState(true);
  const [desparasitado, setDesparasitado] = useState(true);
  const [aptoApartamento, setAptoApartamento] = useState(true);
  const [aptoNinos, setAptoNinos] = useState(true);
  const [aptoOtrasMascotas, setAptoOtrasMascotas] = useState(true);
  const [creadaSlug, setCreadaSlug] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const categoriaEdad: CategoriaEdad =
      edadMeses < 12 ? "Cachorro" : edadMeses >= 84 ? "Senior" : "Adulto";
    const edadEtiqueta =
      edadMeses < 12
        ? `${edadMeses} meses`
        : `${Math.floor(edadMeses / 12)} año(s)`;

    const nueva = agregarMascota({
      nombre: nombre.trim(),
      especie,
      raza: raza.trim(),
      edadMeses,
      edadEtiqueta,
      categoriaEdad,
      tamano,
      sexo,
      pesoKg,
      provincia,
      canton: canton.trim(),
      energia,
      aptoApartamento,
      aptoNinos,
      aptoOtrasMascotas,
      experienciaRequerida: experiencia,
      imagen,
      descripcion: descripcion.trim(),
      historia: historia.trim() || "Rescatada por organización acreditada en Costa Rica.",
      fichaSanitaria: {
        vacunado,
        castrado,
        desparasitado,
        microchip: microchip.trim(),
        clinicaCertificadora: clinica.trim(),
        fechaCertificacion: "2026-12-08",
        observaciones: observaciones.trim(),
      },
    });
    setCreadaSlug(nueva.slug);
    setNombre("");
    setDescripcion("");
    setHistoria("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
          <PlusCircle className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
            Registro de mascota con ficha sanitaria y fotografías
          </p>
          <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
            Publicar nueva mascota en catálogo
          </h1>
        </div>
      </div>

      {creadaSlug && (
        <Alert className="border-2 border-[#16A34A] bg-[#E8F3EE]">
          <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
          <AlertTitle className="font-heading text-lg font-extrabold text-[#0F3D2E]">
            Mascota publicada y expediente clínico generado
          </AlertTitle>
          <AlertDescription className="mt-2 flex flex-wrap items-center gap-3 text-base text-[#1E293B]">
            <span>Ya está visible en el catálogo público con su carné clínico certificado.</span>
            <Link
              href={`/mascotas/${creadaSlug}`}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#1B6B50] via-[#175D45] to-[#0F3D2E] px-4 text-sm font-extrabold text-white shadow-sm transition-all hover:shadow-md"
            >
              Ver ficha publicada
            </Link>
          </AlertDescription>
        </Alert>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-8 rounded-2xl border-2 border-[#1B6B50] bg-white p-6 sm:p-8"
      >
        <div>
          <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
            1. Datos generales y fotografía
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <Label htmlFor="pet-nombre" className="text-sm font-extrabold text-[#0F3D2E]">
                Nombre de la mascota
              </Label>
              <Input
                id="pet-nombre"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Toby"
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pet-especie" className="text-sm font-extrabold text-[#0F3D2E]">
                Especie
              </Label>
              <select
                id="pet-especie"
                value={especie}
                onChange={(e) => setEspecie(e.target.value as Especie)}
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                <option value="Perro">Perro</option>
                <option value="Gato">Gato</option>
              </select>
            </div>

            <div>
              <Label htmlFor="pet-raza" className="text-sm font-extrabold text-[#0F3D2E]">
                Raza o mestizaje
              </Label>
              <Input
                id="pet-raza"
                required
                value={raza}
                onChange={(e) => setRaza(e.target.value)}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pet-edad" className="text-sm font-extrabold text-[#0F3D2E]">
                Edad (en meses)
              </Label>
              <Input
                id="pet-edad"
                type="number"
                min={2}
                max={240}
                value={edadMeses}
                onChange={(e) => setEdadMeses(Number(e.target.value))}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pet-tamano" className="text-sm font-extrabold text-[#0F3D2E]">
                Tamaño
              </Label>
              <select
                id="pet-tamano"
                value={tamano}
                onChange={(e) => setTamano(e.target.value as Tamano)}
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                <option value="Pequeño">Pequeño</option>
                <option value="Mediano">Mediano</option>
                <option value="Grande">Grande</option>
              </select>
            </div>

            <div>
              <Label htmlFor="pet-sexo" className="text-sm font-extrabold text-[#0F3D2E]">
                Sexo
              </Label>
              <select
                id="pet-sexo"
                value={sexo}
                onChange={(e) => setSexo(e.target.value as "Hembra" | "Macho")}
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                <option value="Hembra">Hembra</option>
                <option value="Macho">Macho</option>
              </select>
            </div>

            <div>
              <Label htmlFor="pet-peso" className="text-sm font-extrabold text-[#0F3D2E]">
                Peso (kg)
              </Label>
              <Input
                id="pet-peso"
                type="number"
                step="0.5"
                min={1}
                value={pesoKg}
                onChange={(e) => setPesoKg(Number(e.target.value))}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pet-prov" className="text-sm font-extrabold text-[#0F3D2E]">
                Provincia
              </Label>
              <select
                id="pet-prov"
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
              <Label htmlFor="pet-canton" className="text-sm font-extrabold text-[#0F3D2E]">
                Cantón
              </Label>
              <Input
                id="pet-canton"
                required
                value={canton}
                onChange={(e) => setCanton(e.target.value)}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pet-energia" className="text-sm font-extrabold text-[#0F3D2E]">
                Nivel de energía
              </Label>
              <select
                id="pet-energia"
                value={energia}
                onChange={(e) => setEnergia(e.target.value as NivelEnergia)}
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                <option value="Baja">Baja</option>
                <option value="Media">Media</option>
                <option value="Alta">Alta</option>
              </select>
            </div>

            <div>
              <Label htmlFor="pet-exp" className="text-sm font-extrabold text-[#0F3D2E]">
                Experiencia sugerida
              </Label>
              <select
                id="pet-exp"
                value={experiencia}
                onChange={(e) => setExperiencia(e.target.value as ExperienciaMascotas)}
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                <option value="Principiante">Principiante</option>
                <option value="Intermedia">Intermedia</option>
                <option value="Avanzada">Avanzada</option>
              </select>
            </div>

            <div>
              <Label htmlFor="pet-foto" className="text-sm font-extrabold text-[#0F3D2E]">
                Fotografía oficial (DigitalOcean Spaces / Demo)
              </Label>
              <select
                id="pet-foto"
                value={imagen}
                onChange={(e) => setImagen(e.target.value)}
                className="mt-2 h-12 w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3 text-base font-semibold"
              >
                {FOTOS_GALERIA.map((f) => (
                  <option key={f.path} value={f.path}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="pet-desc" className="text-sm font-extrabold text-[#0F3D2E]">
                Descripción pública
              </Label>
              <Textarea
                id="pet-desc"
                required
                rows={3}
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Temperamento, hábitos y tipo de hogar ideal..."
                className="mt-2 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pet-hist" className="text-sm font-extrabold text-[#0F3D2E]">
                Historia de rescate
              </Label>
              <Textarea
                id="pet-hist"
                rows={3}
                value={historia}
                onChange={(e) => setHistoria(e.target.value)}
                placeholder="Breve reseña del rescate y rehabilitación..."
                className="mt-2 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-[#CBD5E1] p-3.5 text-sm font-bold">
              <input
                type="checkbox"
                checked={aptoApartamento}
                onChange={(e) => setAptoApartamento(e.target.checked)}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Apto para apartamento
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-[#CBD5E1] p-3.5 text-sm font-bold">
              <input
                type="checkbox"
                checked={aptoNinos}
                onChange={(e) => setAptoNinos(e.target.checked)}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Apto para niños
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-[#CBD5E1] p-3.5 text-sm font-bold">
              <input
                type="checkbox"
                checked={aptoOtrasMascotas}
                onChange={(e) => setAptoOtrasMascotas(e.target.checked)}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Convive con otras mascotas
            </label>
          </div>
        </div>

        {/* SECCIÓN 2: FICHA SANITARIA */}
        <div className="border-t-2 border-[#E2E8F0] pt-6">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-6 w-6 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
            <h2 className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
              2. Ficha sanitaria certificada
            </h2>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="pet-chip" className="text-sm font-extrabold text-[#0F3D2E]">
                Código de microchip
              </Label>
              <Input
                id="pet-chip"
                required
                value={microchip}
                onChange={(e) => setMicrochip(e.target.value)}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div>
              <Label htmlFor="pet-clinica" className="text-sm font-extrabold text-[#0F3D2E]">
                Clínica veterinaria certificadora
              </Label>
              <Input
                id="pet-clinica"
                required
                value={clinica}
                onChange={(e) => setClinica(e.target.value)}
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#E8F3EE] p-3.5 text-sm font-extrabold text-[#0F3D2E]">
              <input
                type="checkbox"
                checked={vacunado}
                onChange={(e) => setVacunado(e.target.checked)}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Esquema de vacunas completo
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#E8F3EE] p-3.5 text-sm font-extrabold text-[#0F3D2E]">
              <input
                type="checkbox"
                checked={castrado}
                onChange={(e) => setCastrado(e.target.checked)}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Castración certificada
            </label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#E8F3EE] p-3.5 text-sm font-extrabold text-[#0F3D2E]">
              <input
                type="checkbox"
                checked={desparasitado}
                onChange={(e) => setDesparasitado(e.target.checked)}
                className="h-5 w-5 accent-[#1B6B50]"
              />
              Desparasitación vigente
            </label>
          </div>

          <div className="mt-4">
            <Label htmlFor="pet-obs" className="text-sm font-extrabold text-[#0F3D2E]">
              Observaciones veterinarias
            </Label>
            <Input
              id="pet-obs"
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
            />
          </div>
        </div>

        <Button
          type="submit"
          className="h-14 w-full rounded-xl text-lg font-extrabold"
        >
          Publicar mascota y generar expediente clínico
        </Button>
      </form>
    </div>
  );
}
