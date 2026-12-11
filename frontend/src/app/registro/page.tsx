"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, CheckCircle2, UserPlus, AlertCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useKaAdopta } from "@/context/KaAdoptaContext";

const PROVINCIAS = [
  "San José",
  "Alajuela",
  "Cartago",
  "Heredia",
  "Guanacaste",
  "Puntarenas",
  "Limón",
];

export default function RegistroPage() {
  const router = useRouter();
  const { registrarAdoptante } = useKaAdopta();

  const [nombre, setNombre] = useState("");
  const [cedula, setCedula] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [provincia, setProvincia] = useState("San José");
  const [canton, setCanton] = useState("");
  const [consentimiento, setConsentimiento] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; mensaje: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cedulaRegex = /^\d-\d{4}-\d{4}$/;
    if (!cedulaRegex.test(cedula.trim())) {
      setFeedback({
        ok: false,
        mensaje: "Ingresa una cédula costarricense válida con formato X-XXXX-XXXX (ej. 1-1482-0394).",
      });
      return;
    }
    if (!consentimiento) {
      setFeedback({
        ok: false,
        mensaje: "Debes aceptar el consentimiento informado de la Ley N.° 8968 para continuar.",
      });
      return;
    }
    const res = registrarAdoptante({
      nombre,
      cedula,
      correo,
      provincia,
      canton,
      telefono,
      consentimientoLey8968: consentimiento,
    });
    setFeedback(res);
    if (res.ok) {
      setTimeout(() => router.push("/dashboard/perfil"), 1200);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main id="contenido-principal" tabIndex={-1} className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border-2 border-[#1B6B50] bg-white p-8 shadow-lg sm:p-10">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B6B50] text-white">
              <UserPlus className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wider text-[#9A5508]">
                Registro y verificación de identidad
              </p>
              <h1 className="font-heading text-3xl font-extrabold text-[#0F3D2E]">
                Crear cuenta de adoptante
              </h1>
            </div>
          </div>

          <p className="mt-4 text-base text-[#475569]">
            Validamos tu cédula costarricense y correo único para garantizar adopciones
            trazables y proteger tus datos bajo la <strong>Ley N.° 8968</strong>.
          </p>

          {feedback && (
            <Alert
              role={feedback.ok ? "status" : "alert"}
              aria-live={feedback.ok ? "polite" : "assertive"}
              className={`mt-6 border-2 ${
                feedback.ok
                  ? "border-[#16A34A] bg-[#E8F3EE]"
                  : "border-[#DC2626] bg-[#FEF2F2]"
              }`}
            >
              {feedback.ok ? (
                <CheckCircle2 className="h-5 w-5 text-[#16A34A]" />
              ) : (
                <AlertCircle className="h-5 w-5 text-[#DC2626]" />
              )}
              <AlertTitle className="font-heading text-lg font-extrabold text-[#0F3D2E]">
                {feedback.ok ? "Registro verificado" : "Revisa los datos"}
              </AlertTitle>
              <AlertDescription className="text-base text-[#1E293B]">
                {feedback.mensaje}
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <Label htmlFor="reg-nombre" className="text-base font-extrabold text-[#0F3D2E]">
                Nombre completo
              </Label>
              <Input
                id="reg-nombre"
                required
                autoComplete="name"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Laura Vanessa Castro Méndez"
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="reg-cedula" className="text-base font-extrabold text-[#0F3D2E]">
                  Cédula de identidad (CR)
                </Label>
                <Input
                  id="reg-cedula"
                  required
                  value={cedula}
                  onChange={(e) => setCedula(e.target.value)}
                  placeholder="1-1482-0394"
                  className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
                />
              </div>

              <div>
                <Label htmlFor="reg-tel" className="text-base font-extrabold text-[#0F3D2E]">
                  Teléfono celular
                </Label>
                <Input
                  id="reg-tel"
                  required
                  autoComplete="tel"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  placeholder="8845-2190"
                  className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="reg-correo" className="text-base font-extrabold text-[#0F3D2E]">
                Correo electrónico único
              </Label>
              <Input
                id="reg-correo"
                type="email"
                required
                autoComplete="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="nombre@correo.cr"
                className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="reg-prov" className="text-base font-extrabold text-[#0F3D2E]">
                  Provincia
                </Label>
                <select
                  id="reg-prov"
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
                <Label htmlFor="reg-canton" className="text-base font-extrabold text-[#0F3D2E]">
                  Cantón
                </Label>
                <Input
                  id="reg-canton"
                  required
                  value={canton}
                  onChange={(e) => setCanton(e.target.value)}
                  placeholder="Ej. Montes de Oca"
                  className="mt-2 h-12 rounded-xl border-2 border-[#CBD5E1] text-base"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border-2 border-[#1B6B50]/30 bg-[#E8F3EE]/60 p-4 text-sm font-semibold text-[#1E293B]">
              <input
                type="checkbox"
                checked={consentimiento}
                onChange={(e) => setConsentimiento(e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#1B6B50]"
              />
              <span>
                Otorgo consentimiento informado para el tratamiento de mis datos personales
                exclusivamente para procesos de adopción y seguimiento, conforme a la{" "}
                <strong>Ley N.° 8968 de Costa Rica</strong>.
              </span>
            </label>

            <Button
              type="submit"
              className="h-14 w-full rounded-xl text-lg font-extrabold"
            >
              <ShieldCheck className="mr-2 h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              Verificar identidad y crear cuenta
            </Button>
          </form>

          <p className="mt-6 text-center text-base text-[#475569]">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="font-extrabold text-[#1B6B50] underline">
              Iniciar sesión aquí
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
