export type UserRole =
  | "Adoptante"
  | "Organizacion_Albergue"
  | "Clinica_Veterinaria"
  | "Administrador";

export type Especie = "Perro" | "Gato";
export type Tamano = "Pequeño" | "Mediano" | "Grande";
export type CategoriaEdad = "Cachorro" | "Adulto" | "Senior";
export type NivelEnergia = "Baja" | "Media" | "Alta";
export type ExperienciaMascotas = "Principiante" | "Intermedia" | "Avanzada";
export type EstadoAdopcion = "Disponible" | "En Evaluación" | "Adoptada";
export type EstadoSolicitud = "Pendiente" | "En Evaluación" | "Aprobada" | "Rechazada";
export type EstadoAcreditacion = "Acreditada" | "Pendiente" | "Rechazada";
export type EstadoSeguimiento = "Pendiente" | "En Revisión" | "Aprobado" | "Alerta";
export type HitoSeguimiento = 30 | 90 | 180;

export interface PerfilHogar {
  tipoVivienda: "Casa con patio" | "Casa sin patio" | "Apartamento" | "Finca / Zona rural";
  patioCercado: boolean;
  horasDisponiblesDia: number;
  tieneNinos: boolean;
  tieneOtrasMascotas: boolean;
  experiencia: ExperienciaMascotas;
  provincia: string;
  canton: string;
  telefono: string;
}

export interface Usuario {
  id: string;
  nombre: string;
  cedula: string;
  correo: string;
  rol: UserRole;
  verificado: boolean;
  consentimientoLey8968: boolean;
  entidadNombre?: string;
  entidadId?: string;
  codigoProfesional?: string;
  creadoEn: string;
  perfilHogar: PerfilHogar;
}

export interface FichaSanitaria {
  vacunado: boolean;
  castrado: boolean;
  desparasitado: boolean;
  microchip: string;
  clinicaCertificadora: string;
  fechaCertificacion: string;
  observaciones: string;
}

export interface Mascota {
  id: string;
  slug: string;
  nombre: string;
  especie: Especie;
  raza: string;
  edadMeses: number;
  edadEtiqueta: string;
  categoriaEdad: CategoriaEdad;
  tamano: Tamano;
  sexo: "Hembra" | "Macho";
  pesoKg: number;
  provincia: string;
  canton: string;
  energia: NivelEnergia;
  aptoApartamento: boolean;
  aptoNinos: boolean;
  aptoOtrasMascotas: boolean;
  experienciaRequerida: ExperienciaMascotas;
  estadoAdopcion: EstadoAdopcion;
  entidadId: string;
  entidadNombre: string;
  imagen: string;
  descripcion: string;
  historia: string;
  fichaSanitaria: FichaSanitaria;
  publicadoEn: string;
}

export interface EntidadAcreditada {
  id: string;
  nombre: string;
  tipo: "Organizacion_Albergue" | "Clinica_Veterinaria";
  identificacionLegal: string;
  responsable: string;
  correo: string;
  telefono: string;
  provincia: string;
  canton: string;
  estado: EstadoAcreditacion;
  fechaSolicitud: string;
  mascotasActivas: number;
  notasValidacion: string;
}

export interface SolicitudAdopcion {
  id: string;
  codigoTrazabilidad: string;
  mascotaId: string;
  mascotaNombre: string;
  mascotaImagen: string;
  adoptanteId: string;
  adoptanteNombre: string;
  adoptanteCedula: string;
  adoptanteProvincia: string;
  entidadId: string;
  entidadNombre: string;
  puntajeAfinidad: number;
  estado: EstadoSolicitud;
  compromisoLey7451: boolean;
  motivoAdopcion: string;
  fechaSolicitud: string;
  actualizadoEn: string;
  observacionEntidad?: string;
}

export interface VacunaRegistro {
  nombre: string;
  fechaAplicacion: string;
  proximaDosis: string;
  lote: string;
}

export interface ExpedienteClinico {
  id: string;
  codigoCarne: string;
  mascotaId: string;
  mascotaNombre: string;
  especie: Especie;
  microchip: string;
  clinicaNombre: string;
  veterinarioResponsable: string;
  codigoCmv: string;
  castrado: boolean;
  fechaCastracion?: string;
  desparasitacionVigente: boolean;
  ultimaDesparasitacion: string;
  alergiasOCondiciones: string;
  vacunas: VacunaRegistro[];
  estadoTransferencia: "En Entidad" | "Transferido al Adoptante";
  propietarioActual: string;
  fechaTransferencia?: string;
}

export interface SeguimientoPostAdopcion {
  id: string;
  solicitudId: string;
  mascotaId: string;
  mascotaNombre: string;
  mascotaImagen: string;
  adoptanteNombre: string;
  entidadNombre: string;
  hitoDias: HitoSeguimiento;
  fechaLimite: string;
  estado: EstadoSeguimiento;
  comentarioAdoptante?: string;
  archivoEvidencia?: string;
  fechaCarga?: string;
  revisionEntidad?: string;
}

export interface CampanaBienestar {
  id: string;
  titulo: string;
  categoria: "Castración" | "Vacunación" | "Educación" | "Jornada de Adopción";
  organizador: string;
  provincia: string;
  lugar: string;
  fecha: string;
  cuposDisponibles: number;
  descripcion: string;
}

export interface ReporteAbandono {
  id: string;
  codigo: string;
  tipo: "Abandono en vía pública" | "Maltrato o negligencia" | "Camada en riesgo" | "Animal herido";
  urgencia: "Alta" | "Media" | "Baja";
  provincia: string;
  canton: string;
  ubicacionExacta: string;
  descripcion: string;
  reportadoPor: string;
  fecha: string;
  estado: "Recibido" | "En Atención" | "Atendido";
}

export interface RegistroAuditoria {
  id: string;
  usuario: string;
  rol: UserRole;
  tablaAfectada:
    | "entidades_acreditadas"
    | "mascotas"
    | "expedientes_clinicos"
    | "solicitudes_adopcion"
    | "seguimientos_post_adopcion";
  registroId: string;
  accion: "CREATE" | "UPDATE" | "DELETE";
  detalle: string;
  fechaHora: string;
}
