"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PawPrint,
  LayoutDashboard,
  UserCog,
  Building2,
  PlusCircle,
  ClipboardCheck,
  FileHeart,
  CalendarClock,
  ExternalLink,
  Menu,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import type { UserRole } from "@/types/kaadopta";

const SIDEBAR_ITEMS = [
  { href: "/dashboard", label: "Resumen General", icon: LayoutDashboard },
  { href: "/dashboard/perfil", label: "Perfil y Hogar", icon: UserCog },
  { href: "/dashboard/acreditacion", label: "Acreditación", icon: Building2 },
  { href: "/dashboard/mascotas/nueva", label: "Publicar Mascota", icon: PlusCircle },
  { href: "/dashboard/solicitudes", label: "Solicitudes", icon: ClipboardCheck },
  { href: "/dashboard/expedientes", label: "Carné Clínico", icon: FileHeart },
  { href: "/dashboard/seguimientos", label: "Post-Adopción", icon: CalendarClock },
];

const ROLES: Array<{ value: UserRole; label: string }> = [
  { value: "Adoptante", label: "Adoptante" },
  { value: "Organizacion_Albergue", label: "Albergue" },
  { value: "Clinica_Veterinaria", label: "Veterinaria" },
  { value: "Administrador", label: "Administrador" },
];

function SidebarNav({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Navegación del Dashboard" className="flex flex-col gap-1.5">
      {SIDEBAR_ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-bold transition-colors ${
              active
                ? "bg-[#E5983B] text-[#0F172A] shadow-sm"
                : "text-[#E2EFEA] hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { usuarioActual, iniciarSesionPorRol } = useKaAdopta();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F8FAF9]">
      {/* SIDEBAR FIJO ESCRITORIO */}
      <aside className="hidden w-80 shrink-0 flex-col justify-between bg-gradient-to-b from-[#0F3D2E] via-[#124937] to-[#082219] p-6 text-white lg:flex">
        <div>
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl pb-6 border-b border-white/15"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5983B] text-[#0F172A]">
              <PawPrint className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className="font-heading text-2xl font-extrabold leading-none text-white">
                KàAdopta
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F5C27B]">
                Panel de Gestión
              </p>
            </div>
          </Link>

          <div className="mt-6">
            <SidebarNav pathname={pathname} />
          </div>
        </div>

        <div className="mt-8 space-y-3 border-t border-white/15 pt-5">
          <div className="rounded-xl bg-white/10 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#F5C27B]">
              Sesión activa (RBAC)
            </p>
            <p className="mt-1 text-sm font-extrabold text-white">
              {usuarioActual.nombre}
            </p>
            <p className="text-xs font-semibold text-[#CBE3DA]">
              {usuarioActual.rol.replace("_", " ")} · {usuarioActual.cedula}
            </p>
          </div>
          <Link
            href="/mascotas"
            className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/25 text-sm font-bold text-white hover:bg-white/10"
          >
            <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            Ver portal público
          </Link>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-white/85 px-4 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-11 w-11 rounded-xl border-2 border-[#1B6B50] text-[#0F3D2E]"
                      aria-label="Abrir navegación del panel"
                    />
                  }
                >
                  <Menu className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </SheetTrigger>
                <SheetContent side="left" className="w-[310px] bg-[#0F3D2E] p-6 text-white">
                  <SheetHeader className="text-left">
                    <SheetTitle className="font-heading text-2xl font-extrabold text-white">
                      KàAdopta Panel
                    </SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <SidebarNav
                      pathname={pathname}
                      onNavigate={() => setMobileOpen(false)}
                    />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#9A5508]">
                Control de acceso RBAC activo
              </p>
              <p className="font-heading text-xl font-extrabold text-[#0F3D2E]">
                {usuarioActual.nombre}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0F3D2E]">
              <ShieldCheck className="h-4 w-4 text-[#1B6B50]" strokeWidth={1.75} aria-hidden="true" />
              Cambiar rol:
            </span>
            <div role="group" aria-label="Selector rápido de rol RBAC" className="flex flex-wrap gap-1.5">
              {ROLES.map((r) => {
                const active = usuarioActual.rol === r.value;
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => iniciarSesionPorRol(r.value)}
                    aria-pressed={active}
                    className={`h-10 rounded-lg px-4 text-sm font-bold transition-all ${
                      active
                        ? "bg-gradient-to-r from-[#1B6B50] to-[#124A37] text-white shadow-sm"
                        : "border border-slate-300 bg-white text-[#1E293B] hover:border-[#1B6B50]"
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <main id="contenido-principal" tabIndex={-1} className="flex-1 p-4 sm:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
