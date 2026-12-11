# KàAdopta Mascotas — Capa de Presentación (DN02)

Capa de presentación web de **KàAdopta Mascotas** (Proyecto Integrador #5 · SC-630 · Grupo G16 · Universidad Fidélitas), alineada 100 % a los requerimientos (`AN01`) y al Documento de Arquitectura (`DN01`).

## Stack Tecnológico

- **Next.js 16** (App Router, SSR/CSR, metadatos Open Graph)
- **React 19** + **TypeScript (`strict: true`)**
- **Tailwind CSS 4** + **shadcn/ui**
- **Lucide Icons** (trazo uniforme `1.75 px`)
- **Tipografía oficial DN01:** `Plus Jakarta Sans` (títulos) e `Inter` (texto y enlaces)
- **Paleta oficial DN01:** Verde Bosque `#1B6B50`, Ámbar Cálido `#E5983B`, Fondo `#F8FAF9`, Superficie `#FFFFFF`, Texto `#1E293B`

## Ejecución local

```bash
cd frontend
yarn install
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Verificación de calidad (CI)

```bash
yarn lint
yarn tsc --noEmit
yarn build
```

## Cobertura de las 13 Historias de Usuario (`HU-01` a `HU-13`)

| Historia | Módulo | Ruta en la aplicación |
| :--- | :--- | :--- |
| **HU-01** | Registro y verificación de identidad de adoptante (Ley N.° 8968) | `/registro` |
| **HU-02** | Inicio de sesión seguro (JWT) y control de roles (RBAC) | `/login` y selector en `/dashboard` |
| **HU-03** | Consulta y actualización de perfil y datos del hogar | `/dashboard/perfil` |
| **HU-04** | Registro y acreditación de albergues y clínicas veterinarias | `/dashboard/acreditacion` |
| **HU-05** | Registro de mascota con ficha sanitaria y fotografías | `/dashboard/mascotas/nueva` |
| **HU-06** | Catálogo público y ficha compartible con Open Graph | `/mascotas` y `/mascotas/[slug]` |
| **HU-07** | Búsqueda y filtrado por especie, edad, tamaño y provincia | `/mascotas` |
| **HU-08** | Evaluación del hogar y cálculo de compatibilidad | `/matchmaking` |
| **HU-09** | Envío de solicitud formal de adopción (Ley N.° 7451) | `/mascotas/[slug]` |
| **HU-10** | Revisión y cambio de estado de solicitudes recibidas | `/dashboard/solicitudes` |
| **HU-11** | Expediente clínico digital y transferencia atómica del carné | `/dashboard/expedientes` |
| **HU-12** | Alertas y carga de evidencias a los 30, 90 y 180 días | `/dashboard/seguimientos` |
| **HU-13** | Reportes ciudadanos de abandono y campañas de bienestar | `/comunidad` |

## Datos temporales (`frontend/data/`)

Mientras se desarrolla el backend en Django REST Framework (`SC-702`), toda la capa de presentación consume archivos JSON locales en `frontend/data/` con estado interactivo en memoria para demostrar todas las acciones de la plataforma.
