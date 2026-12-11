"use client";

import React, { createContext, useContext, useState } from "react";
import mascotasInicial from "../../data/mascotas.json";
import usuariosInicial from "../../data/usuarios.json";
import entidadesInicial from "../../data/entidades.json";
import solicitudesInicial from "../../data/solicitudes.json";
import expedientesInicial from "../../data/expedientes.json";
import seguimientosInicial from "../../data/seguimientos.json";
import campanasReportesInicial from "../../data/campanas-reportes.json";
import auditoriaInicial from "../../data/auditoria.json";
import type {
  CampanaBienestar,
  EntidadAcreditada,
  EstadoAcreditacion,
  EstadoSolicitud,
  ExpedienteClinico,
  Mascota,
  PerfilHogar,
  RegistroAuditoria,
  ReporteAbandono,
  SeguimientoPostAdopcion,
  SolicitudAdopcion,
  UserRole,
  Usuario,
} from "@/types/kaadopta";

interface KaAdoptaContextValue {
  usuarioActual: Usuario;
  usuarios: Usuario[];
  mascotas: Mascota[];
  entidades: EntidadAcreditada[];
  solicitudes: SolicitudAdopcion[];
  expedientes: ExpedienteClinico[];
  seguimientos: SeguimientoPostAdopcion[];
  campanas: CampanaBienestar[];
  reportes: ReporteAbandono[];
  auditoria: RegistroAuditoria[];

  // HU-01 & HU-02
  iniciarSesionPorRol: (rol: UserRole) => void;
  iniciarSesionPorCorreo: (correo: string) => { ok: boolean; mensaje: string };
  registrarAdoptante: (datos: {
    nombre: string;
    cedula: string;
    correo: string;
    provincia: string;
    canton: string;
    telefono: string;
    consentimientoLey8968: boolean;
  }) => { ok: boolean; mensaje: string };

  // HU-03
  actualizarPerfilHogar: (perfil: PerfilHogar) => void;

  // HU-04
  registrarEntidad: (
    datos: Omit<EntidadAcreditada, "id" | "estado" | "fechaSolicitud" | "mascotasActivas" | "notasValidacion">
  ) => void;
  actualizarEstadoEntidad: (id: string, estado: EstadoAcreditacion, notas: string) => void;

  // HU-05
  agregarMascota: (
    datos: Omit<Mascota, "id" | "slug" | "estadoAdopcion" | "publicadoEn" | "entidadId" | "entidadNombre">
  ) => Mascota;

  // HU-09 & HU-10
  enviarSolicitudAdopcion: (datos: {
    mascotaId: string;
    motivoAdopcion: string;
    puntajeAfinidad: number;
    compromisoLey7451: boolean;
  }) => SolicitudAdopcion;
  actualizarEstadoSolicitud: (
    id: string,
    estado: EstadoSolicitud,
    observacion: string
  ) => void;

  // HU-11
  transferirExpedienteClinico: (expedienteId: string, nuevoPropietario: string) => void;

  // HU-12
  cargarEvidenciaSeguimiento: (
    id: string,
    comentario: string,
    archivoNombre: string
  ) => void;
  revisarSeguimiento: (id: string, aprobado: boolean, comentario: string) => void;

  // HU-13
  crearReporteAbandono: (
    datos: Omit<ReporteAbandono, "id" | "codigo" | "fecha" | "estado">
  ) => ReporteAbandono;
  actualizarEstadoReporte: (
    id: string,
    estado: ReporteAbandono["estado"]
  ) => void;
}

const KaAdoptaContext = createContext<KaAdoptaContextValue | undefined>(undefined);

function hoyISO(): string {
  return "2026-12-08";
}

function ahoraTimestamp(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  return `${hoyISO()} ${hh}:${mm}:${ss}`;
}

export function KaAdoptaProvider({ children }: { children: React.ReactNode }) {
  const [usuarios, setUsuarios] = useState<Usuario[]>(usuariosInicial as Usuario[]);
  const [usuarioActual, setUsuarioActual] = useState<Usuario>(
    (usuariosInicial as Usuario[])[0]
  );
  const [mascotas, setMascotas] = useState<Mascota[]>(mascotasInicial as Mascota[]);
  const [entidades, setEntidades] = useState<EntidadAcreditada[]>(
    entidadesInicial as EntidadAcreditada[]
  );
  const [solicitudes, setSolicitudes] = useState<SolicitudAdopcion[]>(
    solicitudesInicial as SolicitudAdopcion[]
  );
  const [expedientes, setExpedientes] = useState<ExpedienteClinico[]>(
    expedientesInicial as ExpedienteClinico[]
  );
  const [seguimientos, setSeguimientos] = useState<SeguimientoPostAdopcion[]>(
    seguimientosInicial as SeguimientoPostAdopcion[]
  );
  const [campanas] = useState<CampanaBienestar[]>(
    campanasReportesInicial.campanas as CampanaBienestar[]
  );
  const [reportes, setReportes] = useState<ReporteAbandono[]>(
    campanasReportesInicial.reportes as ReporteAbandono[]
  );
  const [auditoria, setAuditoria] = useState<RegistroAuditoria[]>(
    auditoriaInicial as RegistroAuditoria[]
  );
  const [anuncioAccesible, setAnuncioAccesible] = useState("");

  const anunciar = (mensaje: string) => {
    setAnuncioAccesible("");
    setTimeout(() => setAnuncioAccesible(mensaje), 50);
  };

  const registrarLog = (
    tablaAfectada: RegistroAuditoria["tablaAfectada"],
    registroId: string,
    accion: RegistroAuditoria["accion"],
    detalle: string
  ) => {
    setAuditoria((prev) => [
      {
        id: `AUD-${String(prev.length + 1).padStart(3, "0")}`,
        usuario: usuarioActual.nombre,
        rol: usuarioActual.rol,
        tablaAfectada,
        registroId,
        accion,
        detalle,
        fechaHora: ahoraTimestamp(),
      },
      ...prev,
    ]);
  };

  const iniciarSesionPorRol = (rol: UserRole) => {
    const found = usuarios.find((u) => u.rol === rol);
    if (found) {
      setUsuarioActual(found);
      anunciar(`Sesión cambiada al rol ${found.rol.replace("_", " ")}: ${found.nombre}.`);
    }
  };

  const iniciarSesionPorCorreo = (correo: string) => {
    const found = usuarios.find(
      (u) => u.correo.toLowerCase() === correo.trim().toLowerCase()
    );
    if (!found) {
      return {
        ok: false,
        mensaje:
          "No existe una cuenta registrada con ese correo. Prueba con adoptante@kaadopta.cr o selecciona un rol de demostración.",
      };
    }
    setUsuarioActual(found);
    return {
      ok: true,
      mensaje: `Sesión iniciada como ${found.nombre} (${found.rol}).`,
    };
  };

  const registrarAdoptante: KaAdoptaContextValue["registrarAdoptante"] = (datos) => {
    if (
      usuarios.some(
        (u) => u.correo.toLowerCase() === datos.correo.trim().toLowerCase()
      )
    ) {
      return { ok: false, mensaje: "Este correo electrónico ya se encuentra registrado." };
    }
    const nuevo: Usuario = {
      id: `USR-${String(usuarios.length + 1).padStart(3, "0")}`,
      nombre: datos.nombre.trim(),
      cedula: datos.cedula.trim(),
      correo: datos.correo.trim().toLowerCase(),
      rol: "Adoptante",
      verificado: true,
      consentimientoLey8968: datos.consentimientoLey8968,
      creadoEn: hoyISO(),
      perfilHogar: {
        tipoVivienda: "Casa con patio",
        patioCercado: true,
        horasDisponiblesDia: 3,
        tieneNinos: false,
        tieneOtrasMascotas: false,
        experiencia: "Principiante",
        provincia: datos.provincia,
        canton: datos.canton,
        telefono: datos.telefono,
      },
    };
    setUsuarios((prev) => [nuevo, ...prev]);
    setUsuarioActual(nuevo);
    return {
      ok: true,
      mensaje: "Identidad verificada y cuenta de adoptante creada conforme a la Ley N.° 8968.",
    };
  };

  const actualizarPerfilHogar = (perfil: PerfilHogar) => {
    const actualizado: Usuario = { ...usuarioActual, perfilHogar: perfil };
    setUsuarioActual(actualizado);
    setUsuarios((prev) =>
      prev.map((u) => (u.id === actualizado.id ? actualizado : u))
    );
    anunciar("Perfil socioambiental del hogar actualizado correctamente.");
  };

  const registrarEntidad: KaAdoptaContextValue["registrarEntidad"] = (datos) => {
    const id = `ENT-${String(entidades.length + 1).padStart(3, "0")}`;
    const nueva: EntidadAcreditada = {
      ...datos,
      id,
      estado: "Pendiente",
      fechaSolicitud: hoyISO(),
      mascotasActivas: 0,
      notasValidacion: "Solicitud ingresada. Pendiente de verificación documental.",
    };
    setEntidades((prev) => [nueva, ...prev]);
    registrarLog(
      "entidades_acreditadas",
      id,
      "CREATE",
      `Nueva solicitud de acreditación registrada para ${datos.nombre}.`
    );
  };

  const actualizarEstadoEntidad = (
    id: string,
    estado: EstadoAcreditacion,
    notas: string
  ) => {
    setEntidades((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, estado, notasValidacion: notas } : e
      )
    );
    registrarLog(
      "entidades_acreditadas",
      id,
      "UPDATE",
      `Estado de acreditación actualizado a ${estado}. ${notas}`
    );
    anunciar(`Entidad actualizada al estado ${estado}.`);
  };

  const agregarMascota: KaAdoptaContextValue["agregarMascota"] = (datos) => {
    const id = `PET-${String(mascotas.length + 1).padStart(3, "0")}`;
    const slug = `${datos.nombre
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")}-${datos.provincia
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-${mascotas.length + 1}`;
    const nueva: Mascota = {
      ...datos,
      id,
      slug,
      estadoAdopcion: "Disponible",
      publicadoEn: hoyISO(),
      entidadId: usuarioActual.entidadId ?? "ENT-001",
      entidadNombre:
        usuarioActual.entidadNombre ?? "Territorio de Zaguates Costa Rica",
    };
    setMascotas((prev) => [nueva, ...prev]);

    const expId = `EXP-${String(expedientes.length + 1).padStart(3, "0")}`;
    setExpedientes((prev) => [
      {
        id: expId,
        codigoCarne: `CARNE-CR-2026-${String(prev.length + 10).padStart(3, "0")}`,
        mascotaId: id,
        mascotaNombre: nueva.nombre,
        especie: nueva.especie,
        microchip: nueva.fichaSanitaria.microchip,
        clinicaNombre: nueva.fichaSanitaria.clinicaCertificadora,
        veterinarioResponsable: "Dr. Carlos Andrés Vargas Mora",
        codigoCmv: "CMV-4821",
        castrado: nueva.fichaSanitaria.castrado,
        fechaCastracion: nueva.fichaSanitaria.castrado ? hoyISO() : undefined,
        desparasitacionVigente: nueva.fichaSanitaria.desparasitado,
        ultimaDesparasitacion: hoyISO(),
        alergiasOCondiciones: nueva.fichaSanitaria.observaciones,
        vacunas: [
          {
            nombre:
              nueva.especie === "Perro"
                ? "Séxtuple Canina + Antirrábica"
                : "Triple Felina + Antirrábica",
            fechaAplicacion: hoyISO(),
            proximaDosis: "2027-12-08",
            lote: `CR-VAX-${1000 + prev.length}`,
          },
        ],
        estadoTransferencia: "En Entidad",
        propietarioActual: nueva.entidadNombre,
      },
      ...prev,
    ]);

    registrarLog(
      "mascotas",
      id,
      "CREATE",
      `Publicación de ${nueva.nombre} (${nueva.especie}) con ficha sanitaria certificada.`
    );
    return nueva;
  };

  const enviarSolicitudAdopcion: KaAdoptaContextValue["enviarSolicitudAdopcion"] = (
    datos
  ) => {
    const pet = mascotas.find((m) => m.id === datos.mascotaId);
    const id = `SOL-2026-${String(solicitudes.length + 1).padStart(3, "0")}`;
    const nueva: SolicitudAdopcion = {
      id,
      codigoTrazabilidad: `KA-2026-${1050 + solicitudes.length}`,
      mascotaId: datos.mascotaId,
      mascotaNombre: pet?.nombre ?? "Mascota",
      mascotaImagen: pet?.imagen ?? "https://live.staticflickr.com/2873/12874964595_b0e6331b3a_b.jpg",
      adoptanteId: usuarioActual.id,
      adoptanteNombre: usuarioActual.nombre,
      adoptanteCedula: usuarioActual.cedula,
      adoptanteProvincia: usuarioActual.perfilHogar.provincia,
      entidadId: pet?.entidadId ?? "ENT-001",
      entidadNombre: pet?.entidadNombre ?? "Entidad Acreditada",
      puntajeAfinidad: datos.puntajeAfinidad,
      estado: "Pendiente",
      compromisoLey7451: datos.compromisoLey7451,
      motivoAdopcion: datos.motivoAdopcion,
      fechaSolicitud: hoyISO(),
      actualizadoEn: hoyISO(),
    };
    setSolicitudes((prev) => [nueva, ...prev]);
    registrarLog(
      "solicitudes_adopcion",
      id,
      "CREATE",
      `Solicitud enviada por ${usuarioActual.nombre} para adoptar a ${nueva.mascotaNombre}.`
    );
    return nueva;
  };

  const actualizarEstadoSolicitud = (
    id: string,
    estado: EstadoSolicitud,
    observacion: string
  ) => {
    const target = solicitudes.find((s) => s.id === id);
    setSolicitudes((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, estado, observacionEntidad: observacion, actualizadoEn: hoyISO() }
          : s
      )
    );

    if (target && estado === "Aprobada") {
      setMascotas((prev) =>
        prev.map((m) =>
          m.id === target.mascotaId ? { ...m, estadoAdopcion: "Adoptada" } : m
        )
      );
      setExpedientes((prev) =>
        prev.map((e) =>
          e.mascotaId === target.mascotaId
            ? {
                ...e,
                estadoTransferencia: "Transferido al Adoptante",
                propietarioActual: target.adoptanteNombre,
                fechaTransferencia: hoyISO(),
              }
            : e
        )
      );
      setSeguimientos((prev) => {
        const yaExiste = prev.some((seg) => seg.solicitudId === target.id);
        if (yaExiste) return prev;
        const hitos: Array<{ dias: 30 | 90 | 180; fecha: string }> = [
          { dias: 30, fecha: "2027-01-07" },
          { dias: 90, fecha: "2027-03-08" },
          { dias: 180, fecha: "2027-06-06" },
        ];
        const nuevos = hitos.map((h, i) => ({
          id: `SEG-${String(prev.length + i + 1).padStart(3, "0")}`,
          solicitudId: target.id,
          mascotaId: target.mascotaId,
          mascotaNombre: target.mascotaNombre,
          mascotaImagen: target.mascotaImagen,
          adoptanteNombre: target.adoptanteNombre,
          entidadNombre: target.entidadNombre,
          hitoDias: h.dias,
          fechaLimite: h.fecha,
          estado: "Pendiente" as const,
        }));
        return [...nuevos, ...prev];
      });
    } else if (target && estado === "En Evaluación") {
      setMascotas((prev) =>
        prev.map((m) =>
          m.id === target.mascotaId ? { ...m, estadoAdopcion: "En Evaluación" } : m
        )
      );
    }

    registrarLog(
      "solicitudes_adopcion",
      id,
      "UPDATE",
      `Solicitud actualizada a ${estado}. ${observacion}`
    );
    anunciar(`Solicitud actualizada al estado ${estado}.`);
  };

  const transferirExpedienteClinico = (
    expedienteId: string,
    nuevoPropietario: string
  ) => {
    setExpedientes((prev) =>
      prev.map((e) =>
        e.id === expedienteId
          ? {
              ...e,
              estadoTransferencia: "Transferido al Adoptante",
              propietarioActual: nuevoPropietario,
              fechaTransferencia: hoyISO(),
            }
          : e
      )
    );
    registrarLog(
      "expedientes_clinicos",
      expedienteId,
      "UPDATE",
      `Transferencia atómica del carné clínico digital a ${nuevoPropietario}.`
    );
  };

  const cargarEvidenciaSeguimiento = (
    id: string,
    comentario: string,
    archivoNombre: string
  ) => {
    setSeguimientos((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              estado: "En Revisión",
              comentarioAdoptante: comentario,
              archivoEvidencia: archivoNombre,
              fechaCarga: hoyISO(),
            }
          : s
      )
    );
    registrarLog(
      "seguimientos_post_adopcion",
      id,
      "UPDATE",
      `Evidencia fotográfica (${archivoNombre}) cargada por el adoptante para revisión.`
    );
  };

  const revisarSeguimiento = (
    id: string,
    aprobado: boolean,
    comentario: string
  ) => {
    setSeguimientos((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              estado: aprobado ? "Aprobado" : "Alerta",
              revisionEntidad: comentario,
            }
          : s
      )
    );
    registrarLog(
      "seguimientos_post_adopcion",
      id,
      "UPDATE",
      `Seguimiento marcado como ${aprobado ? "Aprobado" : "Alerta"}: ${comentario}`
    );
  };

  const crearReporteAbandono: KaAdoptaContextValue["crearReporteAbandono"] = (
    datos
  ) => {
    const id = `REP-2026-${String(reportes.length + 16).padStart(3, "0")}`;
    const nuevo: ReporteAbandono = {
      ...datos,
      id,
      codigo: `DEN-CR-${String(reportes.length + 16).padStart(3, "0")}`,
      fecha: hoyISO(),
      estado: "Recibido",
    };
    setReportes((prev) => [nuevo, ...prev]);
    return nuevo;
  };

  const actualizarEstadoReporte = (
    id: string,
    estado: ReporteAbandono["estado"]
  ) => {
    setReportes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, estado } : r))
    );
  };

  return (
    <KaAdoptaContext.Provider
      value={{
        usuarioActual,
        usuarios,
        mascotas,
        entidades,
        solicitudes,
        expedientes,
        seguimientos,
        campanas,
        reportes,
        auditoria,
        iniciarSesionPorRol,
        iniciarSesionPorCorreo,
        registrarAdoptante,
        actualizarPerfilHogar,
        registrarEntidad,
        actualizarEstadoEntidad,
        agregarMascota,
        enviarSolicitudAdopcion,
        actualizarEstadoSolicitud,
        transferirExpedienteClinico,
        cargarEvidenciaSeguimiento,
        revisarSeguimiento,
        crearReporteAbandono,
        actualizarEstadoReporte,
      }}
    >
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {anuncioAccesible}
      </div>
      {children}
    </KaAdoptaContext.Provider>
  );
}

export function useKaAdopta() {
  const ctx = useContext(KaAdoptaContext);
  if (!ctx) {
    throw new Error("useKaAdopta debe utilizarse dentro de KaAdoptaProvider");
  }
  return ctx;
}
