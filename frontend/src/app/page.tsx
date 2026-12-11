"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShieldCheck,
  FileHeart,
  CalendarClock,
  Building2,
  Stethoscope,
  UserCheck,
  SlidersHorizontal,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FichaMascotaCard } from "@/components/FichaMascotaCard";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import type { UserRole } from "@/types/kaadopta";

const ROLE_CARDS: Array<{
  rol: UserRole;
  titulo: string;
  descripcion: string;
  ruta: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  {
    rol: "Adoptante",
    titulo: "Adoptante",
    descripcion: "Calcula afinidad, solicita adopción y recibe tu carné clínico digital.",
    ruta: "/dashboard",
    icon: UserCheck,
  },
  {
    rol: "Organizacion_Albergue",
    titulo: "Albergue",
    descripcion: "Publica fichas sanitarias, evalúa solicitudes y supervisa seguimientos.",
    ruta: "/dashboard/solicitudes",
    icon: Building2,
  },
  {
    rol: "Clinica_Veterinaria",
    titulo: "Clínica Veterinaria",
    descripcion: "Certifica vacunas, castración y transfiere expedientes médicos.",
    ruta: "/dashboard/expedientes",
    icon: Stethoscope,
  },
  {
    rol: "Administrador",
    titulo: "Administración",
    descripcion: "Acredita organizaciones y audita las bitácoras del sistema.",
    ruta: "/dashboard/acreditacion",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  const router = useRouter();
  const { mascotas, entidades, iniciarSesionPorRol } = useKaAdopta();
  const disponibles = mascotas.filter((m) => m.estadoAdopcion !== "Adoptada").slice(0, 3);
  const acreditadasCount = entidades.filter((e) => e.estado === "Acreditada").length;

  const entrarComoRol = (rol: UserRole, ruta: string) => {
    iniciarSesionPorRol(rol);
    router.push(ruta);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="flex-1">
        {/* HERO EDITORIAL MINIMALISTA ESTILO APPLE CON GRADIENTE SUTIL */}
        <section className="hero-mesh overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-[#0F172A] sm:text-6xl lg:text-7xl">
                Adopta con certeza.{" "}
                <span className="text-gradient-brand">Salud certificada</span>{" "}
                en cada historia.
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:mt-6 sm:text-xl">
                Conectamos familias costarricenses con albergues y clínicas veterinarias
                acreditadas. Afinidad real de hogar, carné clínico digital y seguimiento
                programado sin improvisación.
              </p>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/mascotas"
                  className="inline-flex h-13 items-center justify-center rounded-xl bg-gradient-to-r from-[#1B6B50] to-[#0F3D2E] px-8 text-base font-bold text-white shadow-lg shadow-[#1B6B50]/20 transition-all hover:scale-[1.01] hover:shadow-xl sm:h-14 sm:px-9"
                >
                  Explorar mascotas
                  <ArrowRight className="ml-2 h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </Link>
                <Link
                  href="/matchmaking"
                  className="inline-flex h-13 items-center justify-center rounded-xl border border-slate-300 bg-white/90 px-8 text-base font-bold text-[#0F172A] shadow-xs backdrop-blur-md transition-all hover:border-[#1B6B50] hover:bg-white sm:h-14 sm:px-9"
                >
                  Calcular mi afinidad
                </Link>
              </div>
            </div>

            {/* GALERÍA EDITORIAL CON FOTOGRAFÍAS REALES LIBRES DE DERECHOS */}
            <div className="mt-16 grid gap-6 md:grid-cols-12">
              <Link
                href="/mascotas/luna-zaguate-dorada-heredia"
                className="group relative aspect-[16/10] overflow-hidden rounded-3xl shadow-xl md:col-span-7 md:aspect-auto md:min-h-[430px]"
              >
                <Image
                  src="https://live.staticflickr.com/2873/12874964595_b0e6331b3a_b.jpg"
                  alt="Luna, perra dorada vacunada y certificada en Heredia"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082219]/90 via-[#082219]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5C27B]">
                    Disponible en Heredia
                  </p>
                  <h2 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
                    Luna · Carné clínico al día
                  </h2>
                  <p className="mt-1 max-w-lg text-base text-[#E2EFEA]">
                    Respaldada por Territorio de Zaguates y certificada por veterinario colegiado.
                  </p>
                </div>
              </Link>

              <div className="grid gap-6 md:col-span-5">
                <Link
                  href="/mascotas/milo-gato-atigrado-san-jose"
                  className="group relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lg md:min-h-[205px]"
                >
                  <Image
                    src="https://live.staticflickr.com/65535/55501216599_06712f0848_b.jpg"
                    alt="Milo, gato atigrado castrado y certificado en San José"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082219]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F5C27B]">
                      San José · Apto apartamento
                    </p>
                    <p className="font-heading text-2xl font-extrabold">Milo</p>
                  </div>
                </Link>

                <Link
                  href="/mascotas/bruno-pastor-mestizo-san-jose"
                  className="group relative aspect-[16/10] overflow-hidden rounded-3xl shadow-lg md:min-h-[205px]"
                >
                  <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/0/0c/Deutscher_Sch%C3%A4ferhund-_portrait.JPG"
                    alt="Bruno, perro pastor mestizo saludable en Escazú"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082219]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F5C27B]">
                      Escazú · Energía alta
                    </p>
                    <p className="font-heading text-2xl font-extrabold">Bruno</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO GRID ESTILO APPLE — IMPACTO Y TRAZABILIDAD */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9A5508]">
              Por qué existe KàAdopta
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
              Datos reales. Proceso diseñado para durar.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <div className="rounded-3xl bg-gradient-to-br from-[#0F3D2E] via-[#15523D] to-[#1B6B50] p-8 text-white shadow-lg md:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#F5C27B]">
                INEC Costa Rica, 2024
              </p>
              <p className="mt-4 font-heading text-6xl font-extrabold tracking-tight text-white">
                62,2 %
              </p>
              <p className="mt-3 text-lg leading-relaxed text-[#E2EFEA]">
                de los hogares costarricenses convive con al menos un perro o un gato, pero
                menos del 10 % proviene de adopciones formales (SENASA).
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#FDF3E3] via-[#FBF0DC] to-[#F7E5C4] p-8 text-[#0F172A] shadow-sm md:col-span-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5983B] text-[#0F172A]">
                <FileHeart className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-3xl font-extrabold text-[#0F3D2E]">
                Transferencia automática del carné clínico
              </h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#334155]">
                Cada vacuna, desparasitación y cirugía de castración queda certificada por una
                clínica colegiada. Al aprobarse la adopción, el expediente pasa directamente al
                adoptante.
              </p>
            </div>

            <div className="apple-card rounded-3xl p-8 md:col-span-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F3EE] text-[#1B6B50]">
                <CalendarClock className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-3xl font-extrabold text-[#0F172A]">
                Seguimiento a 30, 90 y 180 días
              </h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-[#475569]">
                Alertas programadas acompañan la adaptación del animal en su nuevo hogar y
                respaldan el cumplimiento de la Ley N.° 7451 de Bienestar Animal.
              </p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#E8F3EE] to-[#FFFFFF] p-8 border border-[#1B6B50]/15 md:col-span-5">
              <p className="text-sm font-bold uppercase tracking-wider text-[#1B6B50]">
                Red verificada
              </p>
              <p className="mt-3 font-heading text-5xl font-extrabold text-[#0F3D2E]">
                {acreditadasCount} entidades
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#334155]">
                Albergues y clínicas veterinarias validadas con cédula jurídica y regencia
                profesional activa.
              </p>
            </div>
          </div>
        </section>

        {/* STOREFRONT DE MASCOTAS DISPONIBLES */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9A5508]">
                Catálogo certificado
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
                Mascotas listas para un hogar
              </h2>
            </div>
            <Link
              href="/mascotas"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-[#0F3D2E] shadow-xs transition-all hover:border-[#1B6B50] hover:bg-[#E8F3EE]"
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Ver catálogo completo ({mascotas.length})
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {disponibles.map((mascota) => (
              <FichaMascotaCard key={mascota.id} mascota={mascota} />
            ))}
          </div>
        </section>

        {/* ACCESO LIMPIO A LOS 4 PERFILES DEL DASHBOARD */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0F3D2E] via-[#134D3A] to-[#0B2C21] p-8 text-white shadow-xl sm:p-14">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#F5C27B]">
                Control de acceso por roles
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-white sm:text-5xl">
                Cuatro perfiles. Una sola plataforma.
              </h2>
              <p className="mt-4 text-lg text-[#D2E6DF]">
                Elige un perfil para entrar al Dashboard con sus permisos y módulos exactos.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ROLE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.rol}
                    type="button"
                    onClick={() => entrarComoRol(card.rol, card.ruta)}
                    className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/95 p-6 text-left text-[#1E293B] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
                  >
                    <div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3EE] text-[#1B6B50] transition-colors group-hover:bg-[#1B6B50] group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-heading text-xl font-extrabold text-[#0F172A]">
                        {card.titulo}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {card.descripcion}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center text-sm font-bold text-[#1B6B50] group-hover:translate-x-1 transition-transform">
                      Entrar al panel
                      <ArrowRight className="ml-1.5 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
