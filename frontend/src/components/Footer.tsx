import React from "react";
import Link from "next/link";
import { PawPrint, ShieldCheck, Scale } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto bg-gradient-to-b from-[#0F3D2E] to-[#082219] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E5983B] to-[#C97B1E] text-[#0F172A]">
                <PawPrint className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-2xl font-extrabold tracking-tight text-white">
                  KàAdopta Mascotas
                </p>
                <p className="text-sm font-medium text-[#F5C27B]">
                  Adopción formal, sanitaria y trazable en Costa Rica
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D2E6DF]">
              Emprendimiento respaldado por SenTech Costa Rica S.A. Conectamos hogares
              responsables con albergues y clínicas veterinarias acreditadas mediante
              afinidad real, carné clínico digital y seguimiento a 30, 90 y 180 días.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 text-sm font-medium text-[#E8F3EE]">
              <span className="inline-flex items-center gap-2 border-l-2 border-[#E5983B] pl-3">
                <Scale className="h-4 w-4 text-[#F5C27B]" strokeWidth={1.75} aria-hidden="true" />
                Ley N.° 7451 — Bienestar Animal
              </span>
              <span className="inline-flex items-center gap-2 border-l-2 border-[#E5983B] pl-3">
                <ShieldCheck className="h-4 w-4 text-[#F5C27B]" strokeWidth={1.75} aria-hidden="true" />
                Ley N.° 8968 — Protección de Datos
              </span>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-[#F5C27B]">
              Explorar
            </h2>
            <ul className="mt-4 space-y-3 text-base">
              <li>
                <Link href="/mascotas" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Catálogo de Mascotas
                </Link>
              </li>
              <li>
                <Link href="/matchmaking" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Motor de Afinidad
                </Link>
              </li>
              <li>
                <Link href="/comunidad" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Campañas y Reportes
                </Link>
              </li>
              <li>
                <Link href="/registro" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Registro de Adoptante
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-[#F5C27B]">
              Gestión
            </h2>
            <ul className="mt-4 space-y-3 text-base">
              <li>
                <Link href="/dashboard" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Dashboard Integral
                </Link>
              </li>
              <li>
                <Link href="/dashboard/solicitudes" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Solicitudes de Adopción
                </Link>
              </li>
              <li>
                <Link href="/dashboard/expedientes" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Carné Clínico Digital
                </Link>
              </li>
              <li>
                <Link href="/dashboard/seguimientos" className="text-[#D2E6DF] transition-colors hover:text-white">
                  Seguimiento 30 / 90 / 180 días
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-sm text-[#B7D5CB] sm:flex-row">
          <p>© 2026 KàAdopta Mascotas · Grupo G16 (SC-630) · Universidad Fidélitas</p>
          <p>Fotografías reales con licencias abiertas CC0 / Dominio Público / CC BY (Openverse y Wikimedia Commons).</p>
        </div>
      </div>
    </footer>
  );
}
