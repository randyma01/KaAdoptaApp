import type { Mascota, PerfilHogar } from "@/types/kaadopta";

export interface ResultadoAfinidad {
  mascota: Mascota;
  puntaje: number;
  nivel: "Excelente" | "Muy Buena" | "Compatible" | "Revisar";
  razones: string[];
  advertencias: string[];
}

export function calcularCompatibilidad(
  mascota: Mascota,
  perfil: PerfilHogar
): ResultadoAfinidad {
  let score = 50;
  const razones: string[] = [];
  const advertencias: string[] = [];

  // 1. Vivienda y espacio (hasta +20)
  if (perfil.tipoVivienda === "Apartamento") {
    if (mascota.aptoApartamento) {
      score += 18;
      razones.push("Se adapta muy bien a vida en apartamento.");
    } else {
      score -= 18;
      advertencias.push("Requiere patio abierto o vivienda amplia.");
    }
  } else if (perfil.patioCercado) {
    score += 20;
    razones.push("Tu hogar cuenta con espacio seguro y patio cercado.");
  } else {
    score += 10;
    razones.push("Espacio residencial adecuado con paseos supervisados.");
  }

  // 2. Energía vs tiempo disponible (hasta +15)
  if (mascota.energia === "Alta") {
    if (perfil.horasDisponiblesDia >= 4) {
      score += 15;
      razones.push("Disponibilidad diaria ideal para su nivel alto de energía.");
    } else {
      score -= 8;
      advertencias.push("Necesita al menos 4 horas diarias de actividad o compañía.");
    }
  } else if (mascota.energia === "Media") {
    score += perfil.horasDisponiblesDia >= 2 ? 14 : 6;
    razones.push("Nivel de energía equilibrado con tu rutina diaria.");
  } else {
    score += 14;
    razones.push("Temperamento sereno que se ajusta a rutinas tranquilas.");
  }

  // 3. Convivencia con niños y otras mascotas (hasta +10)
  if (perfil.tieneNinos) {
    if (mascota.aptoNinos) {
      score += 6;
      razones.push("Sociable y recomendada para hogares con niños.");
    } else {
      score -= 15;
      advertencias.push("Prefiere un hogar tranquilo sin niños pequeños.");
    }
  } else {
    score += 4;
  }

  if (perfil.tieneOtrasMascotas) {
    if (mascota.aptoOtrasMascotas) {
      score += 6;
      razones.push("Convive positivamente con otras mascotas.");
    } else {
      score -= 14;
      advertencias.push("Se recomienda como mascota única en el hogar.");
    }
  } else {
    score += 4;
  }

  // 4. Experiencia (hasta +5)
  const expRank = { Principiante: 1, Intermedia: 2, Avanzada: 3 };
  if (expRank[perfil.experiencia] >= expRank[mascota.experienciaRequerida]) {
    score += 5;
    razones.push("Tu experiencia previa coincide con sus cuidados.");
  } else {
    score -= 6;
    advertencias.push(`Ideal para adoptantes con experiencia ${mascota.experienciaRequerida.toLowerCase()}.`);
  }

  // 5. Proximidad geográfica (+5 bonus)
  if (perfil.provincia === mascota.provincia) {
    score += 5;
    razones.push(`Se encuentra en tu misma provincia (${mascota.provincia}).`);
  }

  const puntaje = Math.max(25, Math.min(99, Math.round(score)));
  const nivel: ResultadoAfinidad["nivel"] =
    puntaje >= 85
      ? "Excelente"
      : puntaje >= 72
        ? "Muy Buena"
        : puntaje >= 58
          ? "Compatible"
          : "Revisar";

  return { mascota, puntaje, nivel, razones, advertencias };
}
