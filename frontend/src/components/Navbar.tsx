"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PawPrint,
  Menu,
  LayoutDashboard,
  Sparkles,
  Search,
  Megaphone,
  ArrowUpRight,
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

const NAV_LINKS = [
  { href: "/mascotas", label: "Catálogo", icon: Search },
  { href: "/matchmaking", label: "Afinidad", icon: Sparkles },
  { href: "/comunidad", label: "Comunidad", icon: Megaphone },
  { href: "/dashboard", label: "Panel", icon: LayoutDashboard },
];

const ROLE_LABELS: Record<string, string> = {
  Adoptante: "Adoptante",
  Organizacion_Albergue: "Albergue",
  Clinica_Veterinaria: "Veterinaria",
  Administrador: "Admin",
};

export function Navbar() {
  const pathname = usePathname();
  const { usuarioActual } = useKaAdopta();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl py-1 pr-2"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1B6B50] to-[#0F3D2E] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <PawPrint className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-heading text-xl font-extrabold leading-none tracking-tight text-[#0F3D2E]">
              KàAdopta{" "}
            </span>
            <span className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A5508]">
              Costa Rica
            </span>
            <span className="sr-only"> — Ir al inicio</span>
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-4 py-2 text-[15px] font-semibold transition-all ${
                  active
                    ? "text-[#0F3D2E] underline decoration-[#1B6B50] decoration-2 underline-offset-8"
                    : "text-[#334155] hover:bg-slate-100/80 hover:text-[#0F3D2E]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="inline-flex h-11 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[#1E293B] transition-colors hover:border-[#1B6B50] hover:text-[#0F3D2E]"
          >
            {ROLE_LABELS[usuarioActual.rol]}
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1B6B50] to-[#124A37] px-5 text-sm font-bold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md"
          >
            <span>Abrir Panel</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="h-11 w-11 rounded-xl border border-slate-300 text-[#0F3D2E]"
                  aria-label="Abrir menú de navegación"
                />
              }
            >
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] bg-white p-6">
              <SheetHeader className="text-left">
                <SheetTitle className="font-heading text-2xl font-extrabold text-[#0F3D2E]">
                  KàAdopta
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Menú móvil" className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href || pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-base font-bold ${
                        active
                          ? "bg-[#1B6B50] text-white"
                          : "bg-[#F8FAF9] text-[#1E293B] hover:bg-[#E8F3EE]"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href="/registro"
                  onClick={() => setOpen(false)}
                  className="mt-4 flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#E5983B] to-[#D9821E] px-4 text-base font-bold text-[#0F172A]"
                >
                  Crear cuenta
                </Link>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center rounded-xl border border-slate-300 px-4 text-base font-semibold text-[#0F3D2E]"
                >
                  Cambiar rol / Ingresar
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
