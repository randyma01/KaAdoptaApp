# Diagramas de Arquitectura — KàAdopta Mascotas (DN01)

Todos los diagramas están disponibles en tres formatos:
- **Fuente editable (Mermaid):** [`mermaid/`](./mermaid/)
- **Vectores escalables (SVG):** [`svg/`](./svg/)
- **Imágenes de alta resolución para Word (PNG):** [`png/`](./png/)

| # | Diagrama | Sección DN01 / Rúbrica | Fuente `.mmd` | Vector `.svg` | Imagen `.png` |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Arquitectura en Tres Capas** | 4.1.1 / IND.1, IND.3 | [01-arquitectura-3-capas.mmd](./mermaid/01-arquitectura-3-capas.mmd) | [SVG](./svg/01-arquitectura-3-capas.svg) | [PNG](./png/01-arquitectura-3-capas.png) |
| 2 | **Diagrama de Clases UML** | 4.1.1 / IND.2 | [02-diagrama-clases.mmd](./mermaid/02-diagrama-clases.mmd) | [SVG](./svg/02-diagrama-clases.svg) | [PNG](./png/02-diagrama-clases.png) |
| 3 | **Diagrama de Paquetes UML** | 4.1.1 / IND.2 | [03-diagrama-paquetes.mmd](./mermaid/03-diagrama-paquetes.mmd) | [SVG](./svg/03-diagrama-paquetes.svg) | [PNG](./png/03-diagrama-paquetes.png) |
| 4 | **Diagrama de Seguridad** | 4.2 / IND.1, IND.3 | [04-diagrama-seguridad.mmd](./mermaid/04-diagrama-seguridad.mmd) | [SVG](./svg/04-diagrama-seguridad.svg) | [PNG](./png/04-diagrama-seguridad.png) |
| 5 | **Diagrama Entidad-Relación** | 4.6.4 / IND.2 | [05-entidad-relacion.mmd](./mermaid/05-entidad-relacion.mmd) | [SVG](./svg/05-entidad-relacion.svg) | [PNG](./png/05-entidad-relacion.png) |
| 6 | **Diagrama de Infraestructura** | 4.6.5 / IND.2 | [06-infraestructura.mmd](./mermaid/06-infraestructura.mmd) | [SVG](./svg/06-infraestructura.svg) | [PNG](./png/06-infraestructura.png) |

## Regenerar imágenes tras editar un `.mmd`
Si modificas cualquier archivo en `mermaid/`, puedes regenerar su SVG y PNG con:

```bash
npx -y @mermaid-js/mermaid-cli -i docs/sc-630/diagramas/mermaid/<archivo>.mmd -o docs/sc-630/diagramas/svg/<archivo>.svg -b white
npx -y @mermaid-js/mermaid-cli -i docs/sc-630/diagramas/mermaid/<archivo>.mmd -o docs/sc-630/diagramas/png/<archivo>.png -b white -s 3
```
