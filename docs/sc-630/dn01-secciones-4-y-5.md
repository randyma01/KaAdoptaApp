# DN01 — Documento de Arquitectura de Software (Secciones 4 y 5)
**Proyecto:** KàAdopta Mascotas: Plataforma de Adopción  
**Responsable de secciones:** Randy Alejandro Martínez Sandí (Grupo G16 — SC-630)  
**Stack definitivo:** Next.js 16 + Tailwind CSS + shadcn/ui · Python 3.12 + Django 5.1 + DRF + Celery · MySQL 8.4 LTS · Redis 7 · DigitalOcean

---

# 4. Objetivos y Restricciones Arquitectónicas

La arquitectura de **KàAdopta Mascotas** responde a la necesidad de transformar la adopción informal en redes sociales en un proceso digital trazable, sanitariamente verificado y auditable en Costa Rica, articulando los 7 módulos funcionales definidos en `AN01` (*Usuarios y Acreditación, Catálogo y Ficha Sanitaria, Matchmaking, Gestión de Adopciones, Expediente Clínico Digital, Fiscalización Post-Adopción y Soporte/Prevención*).

### Objetivos Arquitectónicos
- **Rendimiento (`RQNF-003`):** Procesar consultas al catálogo, cálculo de afinidad y cambios de estado en menos de **2 segundos**.
- **Disponibilidad (`RQNF-004`):** Mantener una disponibilidad operativa mínima del **99,5 %** mensual.
- **Seguridad y cumplimiento legal (`RQNF-001`, `RQNF-002`):** Proteger datos personales y expedientes clínicos bajo la **Ley N.° 8968** y respaldar la trazabilidad de la **Ley N.° 7451** mediante HTTPS/TLS, RBAC y bitácoras de auditoría.
- **Portabilidad y Usabilidad (`RQNF-005`, `RQNF-006`):** Interfaz *Mobile First* responsiva, alineada a criterios básicos **WCAG**, que permita completar una solicitud en menos de 5 minutos.
- **Escalabilidad y Confiabilidad (`RQNF-007`, `RQNF-008`):** Arquitectura modular desacoplada con almacenamiento multimedia independiente y respaldos automáticos diarios (RTO máximo de 4 horas).

### Restricciones Arquitectónicas
- **Presupuesto de emprendimiento:** Costo $0 en licencias de software base e infraestructura en un **único proveedor cloud de facturación fija** (evitando cargos variables imprevistos).
- **Equipo y cronograma:** Desarrollo ejecutado por 2 integrantes (Randy Martínez Sandí y José Alfaro Quesada) dentro del ciclo de 45 semanas (`SC-630 → SC-702 → SC-830`).
- **Separación estricta de responsabilidades:** El front-end en **Next.js** se limita exclusivamente a la capa de presentación (SSR/CSR, SEO y Open Graph); toda la lógica de negocio, seguridad y acceso a datos reside en la API REST de **Django**.

---

## 4.1. Plataforma Tecnológica

### 4.1.1. Aplicación

El sistema implementa una **arquitectura desacoplada en tres capas** que separa la presentación web, la lógica transaccional y la persistencia de datos:

1. **Capa de Presentación (`Next.js 16 + React + TypeScript + Tailwind CSS + shadcn/ui`):**
   - Opera únicamente como cliente web híbrido (SSR para el catálogo público y fichas compartibles con metadatos Open Graph para Facebook/WhatsApp/Telegram según `RF-06`, y CSR para los paneles privados de adoptantes, albergues, clínicas veterinarias y administradores).
   - No accede directamente a la base de datos ni contiene reglas críticas de negocio; consume exclusivamente la API REST mediante HTTPS/JSON.
2. **Capa de Lógica de Negocio (`Python 3.12 + Django 5.1 + Django REST Framework 3.15 + Celery`):**
   - Organizada en aplicaciones modulares por dominio (`users`, `pets`, `matchmaking`, `adoptions`, `clinical`, `followups`, `support`).
   - Gestiona validaciones con *DRF Serializers*, control de acceso RBAC, transacciones atómicas (`@transaction.atomic`) para aprobar adopciones y transferir carnés clínicos (`RF-11`), y tareas programadas con **Celery Beat** para alertas post-adopción a los 30, 90 y 180 días (`RF-12`).
3. **Capa de Integración y Datos (`Django ORM + MySQL 8.4 LTS + Redis 7 + DigitalOcean Spaces`):**
   - **MySQL Community Server 8.4 LTS (InnoDB)** garantiza integridad referencial y transacciones ACID.
   - **Redis 7** actúa únicamente como caché de lectura para el catálogo público y *broker* de colas para Celery (no como base de datos transaccional).
   - **DigitalOcean Spaces** (compatible con S3) almacena fotografías de mascotas, evidencias post-adopción y carnés clínicos en PDF fuera del servidor de aplicación.

- **Diagrama de Arquitectura:** [PNG](./diagramas/png/01-arquitectura-3-capas.png) · [SVG](./diagramas/svg/01-arquitectura-3-capas.svg) · [Mermaid](./diagramas/mermaid/01-arquitectura-3-capas.mmd)
- **Diagrama de Clases UML (`IND.2`):** [PNG](./diagramas/png/02-diagrama-clases.png) · [SVG](./diagramas/svg/02-diagrama-clases.svg) · [Mermaid](./diagramas/mermaid/02-diagrama-clases.mmd)
- **Diagrama de Paquetes UML (`IND.2`):** [PNG](./diagramas/png/03-diagrama-paquetes.png) · [SVG](./diagramas/svg/03-diagrama-paquetes.svg) · [Mermaid](./diagramas/mermaid/03-diagrama-paquetes.mmd)

---

## 4.2. Seguridad

La seguridad parte del **principio de privilegio mínimo**, cumplimiento de la **Ley N.° 8968** (protección de datos personales en Costa Rica) y buenas prácticas **OWASP Top 10**:

- **Autenticación:** Basada en **JWT (`djangorestframework-simplejwt`)** con *Access Token* de vida corta (15 minutos) y *Refresh Token* rotatorio almacenado en cookie `HttpOnly`, `Secure` y `SameSite=Lax`. Las contraseñas se cifran con **Argon2** (`Argon2PasswordHasher`).
- **Autorización por Roles (RBAC):** Validada en cada endpoint del servidor:
  - `Adoptante`: consulta catálogo, gestiona su perfil socioambiental, envía solicitudes, recibe su carné digital y sube evidencias post-adopción.
  - `Organizacion_Albergue` (acreditada): publica mascotas, revisa solicitudes, cambia estados (`Pendiente → En Evaluación → Aprobada/Rechazada`) y fiscaliza seguimientos.
  - `Clinica_Veterinaria` (acreditada): certifica y actualiza expedientes sanitarios (vacunación, castración, desparasitación).
  - `Administrador`: valida personería jurídica/código profesional para acreditar entidades, gestiona campañas y audita bitácoras.
- **Certificados y Cifrado:** Tráfico 100 % cifrado bajo **HTTPS / TLS 1.3** (certificados automáticos vía Cloudflare / Let's Encrypt), cifrado **AES-256 en reposo** en la base de datos y en DigitalOcean Spaces, y **URLs prefirmadas con expiración de 15 minutos** para acceder a carnés médicos o fotografías privadas.
- **Protección de entradas y abuso:** Validación estricta en *DRF Serializers*, consultas parametrizadas por Django ORM, validación de MIME/tamaño en archivos cargados y *rate limiting* con Redis.

### Tablas del CRUD con Bitácoras de Auditoría
Cada operación `CREATE`, `UPDATE` o `DELETE` sobre las siguientes tablas críticas registra automáticamente en `audit_logs` (`usuario_id`, `rol`, `tabla_afectada`, `registro_id`, `accion`, `datos_anteriores`, `datos_nuevos`, `ip_origen`, `fecha_hora`):
1. `entidades_acreditadas`
2. `mascotas`
3. `expedientes_clinicos`
4. `solicitudes_adopcion`
5. `seguimientos_post_adopcion`

- **Diagrama de Seguridad:** [PNG](./diagramas/png/04-diagrama-seguridad.png) · [SVG](./diagramas/svg/04-diagrama-seguridad.svg) · [Mermaid](./diagramas/mermaid/04-diagrama-seguridad.mmd)

---

## 4.3. Tecnologías Utilizadas

- **Front-end (Presentación):** Next.js 16 (App Router, SSR/CSR), React 18/19, TypeScript 5.x, Tailwind CSS 4 y `shadcn/ui` (Radix UI).
- **Back-end (Lógica y API):** Python 3.12, Django 5.1, Django REST Framework 3.15, SimpleJWT, `drf-spectacular` (OpenAPI 3.1), Celery 5 y Gunicorn.
- **Datos y Almacenamiento:** MySQL Community Server 8.4 LTS (InnoDB), Redis 7 y DigitalOcean Spaces (S3).
- **Infraestructura y DevOps:** Docker, Docker Compose, Nginx, Cloudflare (DNS/WAF/SSL) y GitHub Actions.

---

## 4.4. Herramientas Utilizadas para el Desarrollo

| Nombre | Descripción |
| :--- | :--- |
| **Visual Studio Code** | Editor de código principal para desarrollo en TypeScript/Next.js y Python/Django con extensiones de linting y depuración. |
| **Docker Desktop** | Orquestación de contenedores locales (MySQL 8.4, Redis, Django, Celery y Next.js) para garantizar entornos idénticos entre desarrolladores. |
| **MySQL Workbench / DBeaver** | Modelado del diagrama entidad-relación, inspección de tablas y validación de consultas SQL en MySQL 8.4 LTS. |
| **Postman** | Diseño y ejecución de colecciones de pruebas para los endpoints REST, validación de tokens JWT y pruebas por rol. |
| **Git y GitHub** | Control de versiones distribuido, revisión de código mediante Pull Requests y gestión de tareas con GitHub Projects. |
| **GitHub Actions** | Pipeline de Integración Continua (CI) para ejecutar automáticamente validaciones de linting, tipado, compilación y pruebas en cada Pull Request. |
| **SonarQube / SonarCloud** | Análisis estático continuo de calidad y seguridad de código (*code smells*, deuda técnica, cobertura de pruebas, vulnerabilidades OWASP y *Quality Gate*). |
| **Figma** | Diseño de prototipos responsivos, paleta cromática y validación de flujos de usuario antes de programar la capa de presentación. |

---

## 4.5. Estándares de Desarrollo

### Estándares de Codificación y Nomenclatura (`IND.2`)
- **Back-end (Python / Django):** PEP 8 verificado con **Ruff**; `snake_case` para variables, funciones y módulos (`calcular_puntaje_afinidad`); `PascalCase` para clases y modelos (`ExpedienteClinico`).
- **Front-end (TypeScript / Next.js):** Tipado estricto (`strict: true`), **ESLint + Prettier**; `PascalCase` para componentes React (`FichaMascotaCard.tsx`), `camelCase` para funciones y hooks (`useAdoptantePerfil.ts`), `kebab-case` para rutas URL (`/mascotas/[slug]`).
- **Base de Datos (MySQL):** Tablas en plural y `snake_case` (`solicitudes_adopcion`), llaves primarias `id`, llaves foráneas `<entidad>_id` (`mascota_id`), auditoría temporal `creado_en` y `actualizado_en`.
- **API REST:** Rutas versionadas en plural (`/api/v1/mascotas/`, `/api/v1/solicitudes/`), códigos HTTP semánticos y documentación OpenAPI 3.1.
- **Control de Calidad Automatizado (SonarQube Quality Gate):** Todo código nuevo integrado a `develop` o `main` debe superar el *Quality Gate* con 0 vulnerabilidades críticas/altas, 0 bugs bloqueantes, duplicación `< 3 %` y revisión de *Security Hotspots* alineados a OWASP.

### 4.5.1. Interfaces

| Nombre | Descripción |
| :--- | :--- |
| **API REST Interna (`/api/v1/*`)** | Contrato JSON sobre HTTPS entre Next.js y Django REST Framework para autenticación, catálogo, matchmaking, adopciones y expedientes. |
| **Interfaz de Almacenamiento Multimedia (S3 API)** | Conexión entre Django (`django-storages` + `boto3`) y DigitalOcean Spaces para fotos y carnés PDF mediante URLs prefirmadas. |
| **Interfaz de Cola de Tareas (Redis ↔ Celery)** | Comunicación asíncrona entre Django y Celery Worker para programar recordatorios post-adopción (30, 90 y 180 días). |
| **Interfaz de Correo Transaccional (SMTP/API)** | Integración con proveedor de correo (Resend / Brevo) para verificaciones de cuenta, cambios de estado y alertas de seguimiento. |
| **Interfaz de Difusión Social (Open Graph)** | Metadatos dinámicos (`og:title`, `og:image`, `og:description`) generados por Next.js SSR para Facebook, WhatsApp y Telegram. |

### 4.5.2. Datos de Diseño

| Categoría | Especificación para KàAdopta Mascotas |
| :--- | :--- |
| **Títulos Primarios** | `Plus Jakarta Sans` — Bold (700), 28–36 px |
| **Títulos Secundarios** | `Plus Jakarta Sans` — SemiBold (600), 20–24 px |
| **Texto Plano** | `Inter` — Regular (400), 14–16 px, interlineado 1.5 (contraste mínimo WCAG AA 4.5:1) |
| **Acentos y Enlaces** | `Inter` — Medium (500), color primario con subrayado en foco/hover |
| **Cromática** | Primario: Verde Bosque `#1B6B50` · Secundario: Ámbar Cálido `#E5983B` · Fondo: `#F8FAF9` · Superficie: `#FFFFFF` · Texto: `#1E293B` · Semánticos: Éxito `#16A34A`, Alerta `#D97706`, Error `#DC2626` |
| **Iconografía** | **Lucide Icons** (SVG vectoriales minimalistas, trazo uniforme de 1.75 px, integración nativa con `shadcn/ui` y Tailwind CSS) |

---

## 4.6. Componentes

### 4.6.1. Servidor de Pruebas (Staging)
- **Desarrollo local:** Orquestación completa con **Docker Compose** (`$0/mes`) replicando exactamente el entorno de producción.
- **Staging en la nube:** **DigitalOcean Droplet** (1 vCPU, 2 GB RAM, 50 GB SSD, Ubuntu 24.04 LTS — **$12/mes** fijo) vinculado a la rama `develop` para pruebas de integración, rendimiento (`< 2 s`) y validación con *SenTech Costa Rica S.A.*.

### 4.6.2. Servidor de Producción
Infraestructura consolidada en **un solo proveedor (DigitalOcean)** con facturación fija predecible y **Cloudflare** gratuito en el borde:
- **Servidor de Aplicación:** **DigitalOcean Droplet** (2 vCPU, 2–4 GB RAM, 60–80 GB SSD, Ubuntu 24.04 LTS — **$18–$24/mes** fijos) ejecutando contenedores Docker: Nginx, Next.js 16 (SSR), Django + Gunicorn, Celery Worker/Beat y Redis 7.
- **Base de Datos:** **DigitalOcean Managed MySQL 8.4** (1 vCPU, 1 GB RAM, 10 GB SSD en VPC privada — **$15/mes**, respaldos automáticos diarios, RTO `< 4 h`). *(En etapa piloto inicial puede operar contenerizada en el mismo Droplet con backup diario cifrado a Spaces por **$23/mes** totales).*
- **Almacenamiento Multimedia:** **DigitalOcean Spaces** (**$5/mes** fijos: 250 GB de almacenamiento y 1 TB de transferencia).

### 4.6.3. Base de Datos

| Herramientas de Construcción | Detalle |
| :--- | :--- |
| **Entorno de Desarrollo** | MySQL Workbench 8.0 / DBeaver + Migraciones de Django ORM |
| **Lenguaje** | SQL (MySQL) |
| **Sistema Gestor de Base de Datos** | MySQL Community Server 8.4 LTS (Motor InnoDB) |
| **Justificación** | Continuidad directa con `IN02` y `AN01` (`RQNF-007`), licencia Open Source ($0), soporte LTS y transacciones **ACID** con InnoDB para proteger adopciones y transferencias de expedientes clínicos (`RF-11`). No se utiliza NoSQL como intermediaria transaccional; **Redis 7** cubre únicamente caché de catálogo y cola de tareas asíncronas. |

### 4.6.4. Diagrama Entidad-Relación
- **Archivos:** [PNG](./diagramas/png/05-entidad-relacion.png) · [SVG](./diagramas/svg/05-entidad-relacion.svg) · [Mermaid](./diagramas/mermaid/05-entidad-relacion.mmd)

### 4.6.5. Diagrama de Infraestructura (`IND.2`)
- **Archivos:** [PNG](./diagramas/png/06-infraestructura.png) · [SVG](./diagramas/svg/06-infraestructura.svg) · [Mermaid](./diagramas/mermaid/06-infraestructura.mmd)

---

# 5. Control de Cambios y Versiones

Se adopta **GitFlow simplificado** junto con **Conventional Commits** e integración directa con administración de tareas:
- **Ramas:** `main` (protegida, producción), `develop` (integración/pruebas), `feature/HU-XX-descripcion` (por Historia de Usuario) y `fix/descripcion`.
- **Commits:** Prefijos semánticos (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`).
- **Calidad y CI/CD (GitHub Actions + SonarQube):** Cada Pull Request hacia `develop` o `main` dispara automáticamente el flujo `.github/workflows/ci.yml`, el cual ejecuta los *checks* obligatorios:
  1. **Frontend Checks (Next.js):** instalación limpia (`npm ci`), análisis con ESLint, verificación estricta de tipos (`tsc --noEmit`) y compilación (`npm run build`).
  2. **Backend Checks (Django):** análisis estático con Ruff (`ruff check`), ejecución de pruebas unitarias con `pytest` y generación del reporte de cobertura (`coverage.xml`).
  3. **SonarQube / SonarCloud Quality Gate:** escaneo automático de calidad, deuda técnica y vulnerabilidades de seguridad (usando `sonar-project.properties`), bloqueando el *merge* si el *Quality Gate* falla.

### 5.1.1. GitHub e Integración con Administración de Tareas (`IND.5`)
- **Repositorio oficial:** `https://github.com/randyma01/KaAdoptaApp`
- **Configuración e integración:**
  1. Repositorio creado con `README.md`, `.gitattributes`, `.gitignore`, `.github/workflows/ci.yml` y `sonar-project.properties`, agregando a **Randy Martínez Sandí** y **José Alfaro Quesada** como colaboradores.
  2. Reglas de protección en `main` y `develop` requiriendo Pull Request aprobado y todos los *status checks* de GitHub Actions y SonarQube en verde antes de permitir el *merge*.
  3. Tablero **GitHub Projects** (*Backlog → Por Hacer → En Progreso → En Revisión → Hecho*) vinculado al repositorio.
  4. Historias de Usuario (`HU-01` a `HU-13`) creadas como **GitHub Issues** etiquetadas por módulo.
  5. Trazabilidad automática mediante `Closes #<issue>` en los Pull Requests para mover tarjetas a *Hecho* al integrarse el código.
