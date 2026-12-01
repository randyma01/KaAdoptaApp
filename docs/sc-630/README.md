# KàAdopta Mascotas — Documentación del Proyecto (SC-630)

Plataforma digital web (SaaS) para la articulación de comunidades de rescate, regulación sanitaria de procesos y fiscalización post-adopción de animales domésticos en Costa Rica.

## 1. Ficha General del Proyecto
- **Nombre del proyecto:** KàAdopta Mascotas (iniciativa de emprendimiento propio)
- **Empresa patrocinadora:** SenTech Costa Rica S.A.
- **Patrocinador:** Juan Pablo Mayorga Leal (`jpm311296@gmail.com`)
- **Equipo de desarrollo (Grupo G16):**
  - **Randy Alejandro Martínez Sandí** (`1-1627-0570`)
  - **José Ricardo Alfaro Quesada** (`2-0782-0488`)
- **Curso:** SC-630 Análisis y Modelado de Requerimientos — Universidad Fidélitas (Cuatrimestre III, 2026)
- **Repositorio oficial:** https://github.com/randyma01/KaAdoptaApp

## 2. Propósito y Alcance Funcional (AN01)
La plataforma transforma las adopciones informales en redes sociales en un proceso transaccional estructurado, sanitariamente certificado y auditable conforme a la **Ley N.° 7451** (Bienestar de los Animales) y la **Ley N.° 8968** (Protección de Datos Personales):

| Módulo | Requerimientos Funcionales | Historias de Usuario |
| :--- | :--- | :--- |
| **1. Gestión de Usuarios y Acreditación** | `RF-01` Registro y verificación de adoptantes · `RF-02` Autenticación y RBAC · `RF-03` Perfil socioambiental · `RF-04` Acreditación de entidades | `HU-01` a `HU-04` |
| **2. Catálogo y Expediente Sanitario** | `RF-05` Publicación de fichas sanitarias · `RF-06` Catálogo público y enlaces compartibles · `RF-07` Búsqueda y filtrado avanzado | `HU-05` a `HU-07` |
| **3. Afinidad (Matchmaking)** | `RF-08` Evaluación socioambiental y cálculo de compatibilidad | `HU-08` |
| **4. Gestión de Adopciones** | `RF-09` Envío de solicitud formal · `RF-10` Workflow de estados (`Pendiente → En Evaluación → Aprobada / Rechazada`) | `HU-09` a `HU-10` |
| **5. Expediente Clínico Digital** | `RF-11` Transferencia automática del carné médico digital al aprobarse la entrega | `HU-11` |
| **6. Fiscalización Post-Adopción** | `RF-12` Alertas programadas y carga de evidencias a los **30, 90 y 180 días** | `HU-12` |
| **7. Soporte y Prevención** | `RF-13` Reportes de abandono y campañas educativas de bienestar/castración | `HU-13` |

### Requerimientos No Funcionales Clave (`AN01`)
- **`RQNF-001` Seguridad y privacidad:** HTTPS/TLS 1.3, cifrado AES-256 en reposo y cumplimiento de Ley N.° 8968.
- **`RQNF-002` RBAC y auditoría:** Modificación clínica exclusiva a perfiles acreditados con bitácoras CRUD inmutables.
- **`RQNF-003` Rendimiento:** Respuesta `< 2 s` en catálogo, matchmaking y cambios de estado.
- **`RQNF-004` Disponibilidad:** Mínimo `99,5 %` mensual.
- **`RQNF-005` / `RQNF-006` Portabilidad y Usabilidad:** Diseño responsivo *Mobile First*, lineamientos básicos WCAG y registro/postulación `< 5 min`.
- **`RQNF-007` Escalabilidad:** Arquitectura desacoplada (Next.js + Django DRF + MySQL) con almacenamiento multimedia independiente.
- **`RQNF-008` Confiabilidad:** Respaldos diarios automáticos con RTO máximo de `4 horas`.
- **`RQNF-009` Mantenibilidad:** Código modular, documentación OpenAPI y control de versiones en GitHub.

## 3. Stack Tecnológico Definitivo y Costos Fijos
- **Front-end (solo presentación):** Next.js 16 (App Router, SSR catálogo / CSR paneles), React, TypeScript, Tailwind CSS y `shadcn/ui`.
- **Back-end (API REST):** Python 3.12, Django 5.1, Django REST Framework 3.15, SimpleJWT y Celery (Worker + Beat).
- **Base de datos y soporte:** MySQL Community Server 8.4 LTS (InnoDB), Redis 7 (caché de lectura + cola Celery) y DigitalOcean Spaces (S3 para fotos y carnés PDF).
- **Infraestructura (proveedor único, factura fija):** DigitalOcean + Cloudflare DNS/WAF/SSL gratuito. *(Alternativa opcional para el front-end: Vercel capa gratuita).*

| Etapa | Configuración | Costo mensual estimado |
| :--- | :--- | :---: |
| **Desarrollo / Pruebas** | Docker Compose local | **$0 USD/mes** |
| **Piloto / MVP Inicial** | DigitalOcean Droplet (2 GB RAM) + Spaces (250 GB) + Cloudflare Gratis | **~$23 USD/mes** |
| **Producción Consolidada** | Droplet (2–4 GB RAM) + Managed MySQL 8.4 (backups diarios) + Spaces | **~$38–$44 USD/mes** |

## 4. Índice de esta Carpeta
- [`dn01-secciones-4-y-5.md`](./dn01-secciones-4-y-5.md): Redacción completa de las secciones 4 y 5 del Documento de Arquitectura (`DN01`).
- [`diagramas/`](./diagramas/README.md): Los 6 diagramas de arquitectura en formato **Mermaid (`.mmd`)**, **Vector (`.svg`)** e **Imagen alta resolución (`.png`)**.
- [`docs/entregas/`](./docs/entregas/): PDFs oficiales de la Propuesta, Entrega 1 (`IN01`), Entrega 2 (`IN02`) y Entrega 3 (`AN01`).
- [`docs/instructivos/`](./docs/instructivos/): Consignas, rúbricas (Entregas #1 a #4), programa del curso y disposiciones generales.
- [`docs/plantillas/`](./docs/plantillas/): Plantilla oficial `DN01-Documento-de-Arquitectura.docx`.
