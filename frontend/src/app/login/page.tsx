"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Lock,
  ShieldCheck,
  Building2,
  Stethoscope,
  UserCheck,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useKaAdopta } from "@/context/KaAdoptaContext";
import type { UserRole } from "@/types/kaadopta";

const DEMO_ACCOUNTS: Array<{
  rol: UserRole;
  titulo: string;
  correo: string;
  detalle: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  {
    rol: "Adoptante",
    titulo: "Adoptante Verificado",
    correo: "adoptante@kaadopta.cr",
    detalle: "Andrés Jiménez · Perfil, solicitudes, carné y evidencias 30/90/180.",
    icon: UserCheck,
  },
  {
    rol: "Organizacion_Albergue",
    titulo: "Organización / Albergue",
    correo: "albergue@kaadopta.cr",
    detalle: "Territorio de Zaguates · Publicar mascotas, aprobar solicitudes y fiscalizar.",
    icon: Building2,
  },
  {
    rol: "Clinica_Veterinaria",
    titulo: "Clínica Veterinaria",
    correo: "veterinaria@kaadopta.cr",
    detalle: "Clínica Escazú Integral · Certificar fichas y transferir carnés clínicos.",
    icon: Stethoscope,
  },
  {
    rol: "Administrador",
    titulo: "Administrador del Sistema",
    correo: "admin@kaadopta.cr",
    detalle: "Diego Salas · Acreditar entidades y auditar bitácoras críticas.",
    icon: ShieldCheck,
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { iniciarSesionPorCorreo, iniciarSesionPorRol } = useKaAdopta();
  const [correo, setCorreo] = useState("adoptante@kaadopta.cr");
  const [clave, setClave] = useState("KaAdopta2026!");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = iniciarSesionPorCorreo(correo);
    if (!res.ok) {
      setError(res.mensaje);
      return;
    }
    setError(null);
    router.push("/dashboard");
  };

  const accederDemo = (rol: UserRole) => {
    iniciarSesionPorRol(rol);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-3xl border-2 border-[#1B6B50] bg-white p-8 shadow-lg lg:col-span-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
              <Lock className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
              Acceso seguro por rol
            </p>
            <h1 className="mt-1 font-heading text-3xl font-extrabold text-[#0F3D2E]">
              Iniciar sesión segura
            </h1>
            <p className="mt-2 text-base text-[#475569]">
              Acceso protegido con cifrado Argon2 y tokens JWT rotatorios (simulación de
              capa de presentación con datos JSON).
            </p>

            {error && (
              <Alert role="alert" aria-live="assertive" className="mt-5 border-2 border-[#DC2626] bg-[#FEF2F2]">
                <AlertDescription className="text-sm font-bold text-[#991B1B]">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <Label htmlFor="login-correo" className="text-base font-extrabold text-[#0F3D2E]">
                  Correo electrónico
                </Label>
                <Input
                  id="login-correo"
                  type="email"
                  required
                  autoComplete="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
                />
              </div>

              <div>
                <Label htmlFor="login-clave" className="text-base font-extrabold text-[#0F3D2E]">
                  Contraseña
                </Label>
                <Input
                  id="login-clave"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={clave}
                  onChange={(e) => setClave(e.target.value)}
                  className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
                />
              </div>

              <Button
                type="submit"
                className="h-14 w-full rounded-xl text-lg font-extrabold"
              >
                Ingresar al Dashboard
                <ArrowRight className="ml-2 h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </Button>
            </form>

            <p className="mt-6 text-center text-base text-[#475569]">
              ¿Nuevo adoptante?{" "}
              <Link href="/registro" className="font-extrabold text-[#1B6B50] underline">
                Crear cuenta verificada
              </Link>
            </p>
          </div>

          {/* ACCESO DIRECTO POR ROL RBAC */}
          <div className="rounded-3xl bg-[#0F3D2E] p-8 text-white lg:col-span-7">
            <p className="text-sm font-extrabold uppercase tracking-wider text-[#F5C27B]">
              Acceso rápido para demostración (4 Roles RBAC)
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-white">
              Prueba los permisos de cada rol en un clic
            </h2>
            <p className="mt-2 text-base text-[#E2EFEA]">
              Cada perfil habilita sus vistas y acciones autorizadas dentro del Dashboard de
              KàAdopta Mascotas.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {DEMO_ACCOUNTS.map((acc) => {
                const Icon = acc.icon;
                return (
                  <button
                    key={acc.rol}
                    type="button"
                    onClick={() => accederDemo(acc.rol)}
                    className="flex flex-col justify-between rounded-2xl border-2 border-white/20 bg-white p-5 text-left text-[#1E293B] transition-all hover:-translate-y-0.5 hover:border-[#E5983B]"
                  >
                    <div>
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F3EE] text-[#1B6B50]">
                        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-heading text-xl font-extrabold text-[#0F3D2E]">
                        {acc.titulo}
                      </h3>
                      <p className="mt-1 text-xs font-bold text-[#9A5508]">{acc.correo}</p>
                      <p className="mt-2 text-sm text-[#475569]">{acc.detalle}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center text-sm font-extrabold text-[#1B6B50]">
                      Entrar como {acc.titulo.split(" ")[0]}
                      <ArrowRight className="ml-1.5 h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
