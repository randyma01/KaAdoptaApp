# 🐾 KàAdopta Mascotas

> **Plataforma Web para la Adopción Responsable, Verificación Sanitaria y Seguimiento Post-Adopción en Costa Rica**  
> Proyecto integrador de los cursos **[SC-630] Análisis y Modelado de Requerimientos**, **[SC-702] Diseño y Desarrollo de Sistemas** y **[SC-830] Ingeniería de Software**: Universidad Fidélitas (Grupo G16).

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Base_UI-18181B?style=for-the-badge)](https://ui.shadcn.com)
[![Yarn](https://img.shields.io/badge/Yarn-1.22-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white)](https://yarnpkg.com)
[![GitHub Projects](https://img.shields.io/badge/GitHub-Scrum_Board-1B6B50?style=for-the-badge&logo=github&logoColor=white)](https://github.com/users/randyma01/projects/2)
[![CI Status](https://img.shields.io/badge/GitHub_Actions-CI_Ready-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/randyma01/KaAdoptaApp/actions)

📦 **Repositorio oficial (GitHub):** [https://github.com/randyma01/KaAdoptaApp](https://github.com/randyma01/KaAdoptaApp)  
📋 **Tablero Scrum (GitHub Projects):** [https://github.com/users/randyma01/projects/2](https://github.com/users/randyma01/projects/2)  
🏢 **Patrocinador del emprendimiento:** SenTech Costa Rica S.A.

---

## 📌 Tabla de Contenidos
1. [Descripción del Proyecto](#-descripción-del-proyecto)
2. [Integrantes del Equipo (Grupo G16)](#-integrantes-del-equipo-grupo-g16)
3. [Características Principales y Cobertura de Historias](#-características-principales-y-cobertura-de-historias)
4. [Identidad Visual y Accesibilidad (DN01 + WCAG 2.1 AA)](#-identidad-visual-y-accesibilidad-dn01--wcag-21-aa)
5. [Arquitectura del Sistema y Diagramas](#-arquitectura-del-sistema-y-diagramas)
6. [Stack Tecnológico](#-stack-tecnológico)
7. [Estructura del Repositorio](#-estructura-del-repositorio)
8. [Requisitos Previos](#-requisitos-previos)
9. [Instalación y Puesta en Marcha](#-instalación-y-puesta-en-marcha)
10. [Documentación y Entregables (SC-630)](#-documentación-y-entregables-sc-630)
11. [Flujo de Trabajo, CI/CD y Convención de Commits](#-flujo-de-trabajo-cicd-y-convención-de-commits)
12. [Licencia y Contexto Académico](#-licencia-y-contexto-académico)

---

## 📖 Descripción del Proyecto

**KàAdopta Mascotas** transforma la adopción informal en redes sociales en un proceso digital formal, sanitariamente verificado y auditable en Costa Rica. Según el **INEC (2024)**, el **62,2 %** de los hogares costarricenses convive con al menos un perro o un gato, pero menos del **10 %** proviene de adopciones formales (**SENASA**).

La plataforma resuelve esta brecha articulando **7 módulos funcionales** y **4 roles con control de acceso (RBAC)** en cumplimiento con la **Ley N.° 7451 (Bienestar de los Animales)** y la **Ley N.° 8968 (Protección de Datos Personales)**:

* **Adoptantes:** Calculan su afinidad socioambiental con mascotas disponibles, envían solicitudes trazables, reciben el carné clínico digital y cargan evidencias de seguimiento a los 30, 90 y 180 días.
* **Organizaciones y Albergues acreditados:** Publican mascotas con ficha sanitaria verificada, evalúan solicitudes con puntaje de afinidad, cambian estados y fiscalizan seguimientos post-adopción.
* **Clínicas Veterinarias acreditadas:** Certifican vacunas, desparasitaciones, castración y microchip, ejecutando la transferencia del carné clínico digital al adoptante.
* **Administradores:** Validan personerías jurídicas y códigos del Colegio de Médicos Veterinarios (CMV) para acreditar entidades y auditan las bitácoras críticas del sistema.

---

## 👥 Integrantes del Equipo (Grupo G16)

| Integrante | Rol en el Proyecto |
| :--- | :--- |
| **Randy Alejandro Martínez Sandí** | Arquitectura (`DN01` Secciones 4 y 5), CI/CD, GitHub Projects y Capa de Presentación (`DN02`) |
| **José Ricardo Alfaro Quesada** | Análisis de Requerimientos (`AN01`), Arquitectura (`DN01` Secciones 1 a 3) y Documentación |
| **Profesora Rita Robles Loaiza** | Facilitadora del curso `SC-630`: Universidad Fidélitas |

---

## ✨ Características Principales y Cobertura de Historias

La capa de presentación actual (`frontend/`, entregable **DN02**) cubre el **100 % de las 13 Historias de Usuario (`HU-01` a `HU-13`)** consumiendo datos temporales en JSON (`frontend/data/`) con estado interactivo en memoria:

| Historia | Módulo | Funcionalidad Implementada | Ruta |
| :--- | :--- | :--- | :--- |
| **HU-01** | Usuarios y Acreditación | Registro de adoptante con validación de cédula CR y consentimiento Ley N.° 8968 | `/registro` |
| **HU-02** | Usuarios y Acreditación | Inicio de sesión y cambio de permisos para los 4 roles RBAC | `/login` y `/dashboard` |
| **HU-03** | Usuarios y Acreditación | Consulta y actualización del perfil socioambiental del hogar | `/dashboard/perfil` |
| **HU-04** | Usuarios y Acreditación | Registro de albergues/clínicas y acreditación institucional por Administración | `/dashboard/acreditacion` |
| **HU-05** | Catálogo y Sanidad | Publicación de mascota con ficha sanitaria y creación automática de carné clínico | `/dashboard/mascotas/nueva` |
| **HU-06** | Catálogo y Sanidad | Catálogo público, metadatos Open Graph SSR y enlace compartible en WhatsApp | `/mascotas` y `/mascotas/[slug]` |
| **HU-07** | Catálogo y Sanidad | Búsqueda instantánea y filtros por especie, tamaño, edad, provincia y estado | `/mascotas` |
| **HU-08** | Afinidad (Matchmaking) | Evaluación interactiva del hogar y cálculo real de compatibilidad (`%`) | `/matchmaking` |
| **HU-09** | Gestión de Adopciones | Envío de solicitud formal con compromiso Ley N.° 7451 y código de trazabilidad | `/mascotas/[slug]` |
| **HU-10** | Gestión de Adopciones | Revisión y cambio de estado (`Pendiente → En Evaluación → Aprobada / Rechazada`) | `/dashboard/solicitudes` |
| **HU-11** | Expediente Clínico | Carné clínico digital (vacunas, microchip, CMV), transferencia atómica e impresión | `/dashboard/expedientes` |
| **HU-12** | Post-Adopción | Alertas y carga de evidencias a los 30, 90 y 180 días con dictamen del albergue | `/dashboard/seguimientos` |
| **HU-13** | Soporte y Prevención | Campañas acreditadas de bienestar animal y reportes ciudadanos de abandono | `/comunidad` |

---

## 🎨 Identidad Visual y Accesibilidad (DN01 + WCAG 2.1 AA)

* **Paleta oficial DN01:** Verde Bosque (`#1B6B50` / `#0F3D2E`), Ámbar Cálido (`#E5983B` / `#9A5508`), Fondo (`#F8FAF9`), Superficie (`#FFFFFF`), Texto (`#1E293B`), Éxito accesible (`#15803D`), Alerta (`#D97706`) y Error (`#DC2626`).
* **Tipografía oficial autoalojada:** `Plus Jakarta Sans` (títulos) e `Inter` (cuerpo y controles) mediante `@fontsource-variable/*`, sin dependencias externas en compilación.
* **Accesibilidad verificada:** **Lighthouse Accessibility 100 / 100** en portal y dashboard, contraste mínimo WCAG 2.1 AA (`4.5:1+`), enlace *Saltar al contenido principal*, foco visible de `3 px`, regiones vivas `aria-live`, soporte `prefers-reduced-motion` y diseño responsivo *Mobile First*.

---

## 🏗️ Arquitectura del Sistema y Diagramas

El sistema sigue una **arquitectura desacoplada en tres capas** definida en [`docs/sc-630/dn01-secciones-4-y-5.md`](docs/sc-630/dn01-secciones-4-y-5.md):

| Diagrama | PNG | SVG | Fuente Mermaid |
| :--- | :---: | :---: | :---: |
| **Arquitectura de 3 Capas** | [Ver PNG](docs/sc-630/diagramas/png/01-arquitectura-3-capas.png) | [Ver SVG](docs/sc-630/diagramas/svg/01-arquitectura-3-capas.svg) | [`.mmd`](docs/sc-630/diagramas/mermaid/01-arquitectura-3-capas.mmd) |
| **Diagrama de Clases UML** | [Ver PNG](docs/sc-630/diagramas/png/02-diagrama-clases.png) | [Ver SVG](docs/sc-630/diagramas/svg/02-diagrama-clases.svg) | [`.mmd`](docs/sc-630/diagramas/mermaid/02-diagrama-clases.mmd) |
| **Diagrama de Paquetes UML** | [Ver PNG](docs/sc-630/diagramas/png/03-diagrama-paquetes.png) | [Ver SVG](docs/sc-630/diagramas/svg/03-diagrama-paquetes.svg) | [`.mmd`](docs/sc-630/diagramas/mermaid/03-diagrama-paquetes.mmd) |
| **Diagrama de Seguridad** | [Ver PNG](docs/sc-630/diagramas/png/04-diagrama-seguridad.png) | [Ver SVG](docs/sc-630/diagramas/svg/04-diagrama-seguridad.svg) | [`.mmd`](docs/sc-630/diagramas/mermaid/04-diagrama-seguridad.mmd) |
| **Diagrama Entidad-Relación** | [Ver PNG](docs/sc-630/diagramas/png/05-entidad-relacion.png) | [Ver SVG](docs/sc-630/diagramas/svg/05-entidad-relacion.svg) | [`.mmd`](docs/sc-630/diagramas/mermaid/05-entidad-relacion.mmd) |
| **Diagrama de Infraestructura** | [Ver PNG](docs/sc-630/diagramas/png/06-infraestructura.png) | [Ver SVG](docs/sc-630/diagramas/svg/06-infraestructura.svg) | [`.mmd`](docs/sc-630/diagramas/mermaid/06-infraestructura.mmd) |

---

## 🧰 Stack Tecnológico

| Capa | Tecnología | Estado |
| :--- | :--- | :--- |
| **Front-End (Presentación)** | Next.js 16 (App Router + Turbopack), React 19, TypeScript 5 (`strict: true`) | ✅ Implementado (`DN02`) |
| **Estilos y Componentes** | Tailwind CSS v4, `shadcn/ui` (Base UI), Lucide Icons (`1.75 px`) | ✅ Implementado (`DN02`) |
| **Gestor de Paquetes** | Yarn `1.22+` | ✅ Configurado |
| **Datos Temporales (DN02)** | Archivos JSON tipados en `frontend/data/` + Context API | ✅ Implementado (`DN02`) |
| **Back-End (API REST)** | Python 3.12, Django 5.1, Django REST Framework, SimpleJWT, Celery 5 | 🗓️ Planificado (`SC-702`) |
| **Persistencia y Almacenamiento** | MySQL Community Server 8.4 LTS (InnoDB), Redis 7, DigitalOcean Spaces | 🗓️ Planificado (`SC-702`) |
| **CI/CD y Calidad** | GitHub Actions, ESLint, `tsc --noEmit`, SonarQube / SonarCloud | ✅ Configurado |

---

## 📁 Estructura del Repositorio

```text
KaAdoptaApp/
├── .github/workflows/
│   └── ci.yml                       # Pipeline CI: Yarn lint, tsc, build + checks de backend
├── docs/sc-630/
│   ├── dn01-secciones-4-y-5.md      # Documento de Arquitectura (secciones 4 y 5)
│   ├── diagramas/                   # 6 diagramas en formato Mermaid, SVG y PNG
│   ├── docs/                        # Entregas previas (IN01, IN02, AN01), instructivos y plantillas
│   └── estudio-de-caso/             # Instructivo y capturas de GitHub Projects (Scrum)
├── frontend/                        # Capa de Presentación (Next.js 16 + Tailwind v4 + shadcn/ui)
│   ├── data/                        # 8 archivos JSON temporales para las 13 HUs
│   ├── src/
│   │   ├── app/                     # Rutas públicas (/) y Dashboard por roles (/dashboard/*)
│   │   ├── components/              # Navbar, Footer, FichaMascotaCard y shadcn/ui
│   │   ├── context/                 # Estado interactivo global y región aria-live
│   │   ├── lib/                     # Motor de compatibilidad (matchmaking) y utilidades
│   │   └── types/                   # Tipos TypeScript estrictos del dominio
│   ├── next.config.ts
│   ├── package.json
│   └── yarn.lock
├── sonar-project.properties         # Configuración de análisis estático SonarQube
└── README.md
```

---

## 📋 Requisitos Previos

* **Node.js** `20.19+` (recomendado `22 LTS` o superior)
* **Yarn** `1.22+`

---

## 🛠 Instalación y Puesta en Marcha

1. **Clonar el repositorio e ingresar a la capa de presentación:**
   ```bash
   git clone https://github.com/randyma01/KaAdoptaApp.git
   cd KaAdoptaApp/frontend
   ```

2. **Instalar dependencias con Yarn:**
   ```bash
   yarn install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   yarn dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. **Comandos de verificación y producción:**
   ```bash
   yarn lint            # Análisis estático con ESLint
   yarn tsc --noEmit    # Verificación estricta de tipos TypeScript
   yarn build           # Compilación de producción (Next.js 16)
   yarn start           # Ejecutar el servidor de producción
   ```

---

## 📚 Documentación y Entregables (SC-630)

* **Resumen documental SC-630:** [`docs/sc-630/README.md`](docs/sc-630/README.md)
* **Arquitectura de Software (`DN01`):** [`docs/sc-630/dn01-secciones-4-y-5.md`](docs/sc-630/dn01-secciones-4-y-5.md)
* **Entregas aprobadas (`IN01`, `IN02`, `AN01`):** [`docs/sc-630/docs/entregas/`](docs/sc-630/docs/entregas/)
* **Estudio de Caso #1 (Scrum & GitHub Projects):** [`docs/sc-630/estudio-de-caso/`](docs/sc-630/estudio-de-caso/)
* **Guía técnica del Front-End (`DN02`):** [`frontend/README.md`](frontend/README.md)

---

## 🔀 Flujo de Trabajo, CI/CD y Convención de Commits

* **Ramas (GitFlow simplificado):** `main` (protegida con Pull Request e historial lineal), `develop` (integración) y ramas por funcionalidad.
* **Convención de Commits:** [Conventional Commits](https://dev.to/ishanmakadia/git-commit-message-convention-that-you-can-follow-1709) con prefijos semánticos (`feat`, `fix`, `style`, `refactor`, `docs`, `test`, `chore`) y trazabilidad hacia los Issues `#1` a `#13` en **GitHub Projects**.
* **Integración Continua (`.github/workflows/ci.yml`):** Ejecuta automáticamente `yarn install --frozen-lockfile`, `yarn lint`, `yarn tsc --noEmit` y `yarn build` en cada `push` y `pull_request` hacia `develop` y `main`.

---

## ⚖️ Licencia y Contexto Académico

Proyecto desarrollado con fines académicos y de emprendimiento para la **Universidad Fidélitas (Costa Rica)** en colaboración con **SenTech Costa Rica S.A.**  
Las fotografías de mascotas utilizadas en la capa de presentación provienen exclusivamente de fuentes reales con licencias abiertas (**CC0 / Dominio Público / CC BY**) a través de **Openverse** y **Wikimedia Commons**.
