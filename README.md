# AcidMusgø — Web Dossier & Press Kit

> **Neo-soul · Acid jazz · Afro-groove · Electronic textures — Madrid**  
> Web oficial y dossier de contratación: **[acidmusgo.com](https://acidmusgo.com)**

Sitio estático construido con **Astro**, pensado como press kit interactivo y dossier imprimible en **6 páginas A4 exactas** (`ES / EN`), desplegado automáticamente en GitHub Pages.

---

## Características

* **Portada con shader WebGL GLSL** de textura de musgo líquido ácido optimizado para escritorio y móvil.
* **Bilingüe `ES / EN` instantáneo** con enlaces directos por idioma (`acidmusgo.com/?lang=es` y `acidmusgo.com/?lang=en`).
* **Rider técnico interactivo** de 17 canales, 6 envíos de monitor, 3 tomas `230V` y plano de escenario responsive (`3×2` en escritorio y PDF, `2×3` en móvil) + copia de *patch list* y descarga del PDF técnico original.
* **Edición imprimible A4 (6 páginas)** mediante `@media print` dedicado, incluyendo hoja FOH independiente para técnicos de sala.
* **Despliegue automático** en GitHub Pages mediante GitHub Actions al hacer push a `main`.

---

## Comandos básicos

Requiere **Node.js >= 22.22.0**.

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar servidor de desarrollo (hot reload)
npm run dev

# 3. Compilar versión de producción (genera ./dist)
npm run build

# 4. Previsualizar la build de producción en local
npm run preview
```

---

## Estructura del proyecto

| Ruta | Qué contiene |
| :--- | :--- |
| `src/data/dossier.ts` | Todo el contenido `ES / EN` (bios, integrantes, vídeos, fechas, carteles, rider y contacto). |
| `src/components/` | Secciones modulares (`Hero`, `MossShader`, `AboutSection`, `BandSection`, `MediaSection`, `LiveSection`, `RiderSection`, `ContactSection`, `ScrollChoreography`). |
| `src/styles/theme.css` | Sistema visual brutalista minimalista (pantalla y responsive). |
| `src/styles/print.css` | Maquetación editorial A4 de 6 páginas para exportación a PDF. |
| `public/images/` | Foto promocional y carteles de conciertos optimizados. |
| `public/logos/` | Logos oficiales en SVG (`full`, `stencil`, `lined`, `fatlined`). |
| `public/docs/` | Rider técnico original en PDF (`rider-tecnico-acid-musgo.pdf`). |
| `.github/workflows/deploy.yml` | Workflow de build y despliegue a GitHub Pages. |

---

## Exportar el dossier a PDF

1. Abre [acidmusgo.com](https://acidmusgo.com) (o `?lang=en` para la versión en inglés) en Chrome.
2. Pulsa el botón **`PDF`** en la barra superior (o `Cmd/Ctrl + P`).
3. En el diálogo de impresión, selecciona **Guardar como PDF**, **Tamaño A4**, **Márgenes: Ninguno** y activa **Gráficos de fondo**.

---

## Despliegue

Cualquier `git push` a la rama `main` ejecuta automáticamente [.github/workflows/deploy.yml](.github/workflows/deploy.yml) y publica la nueva versión en **[acidmusgo.com](https://acidmusgo.com)**.

```bash
git add .
git commit -m "Update dossier content"
git push origin main
```

---

**Stay acid, stay musgo.**  
[acidmusgo.com](https://acidmusgo.com) · [Instagram `@acid_musgo`](https://www.instagram.com/acid_musgo/) · [YouTube `@AcidMusgo`](https://www.youtube.com/@AcidMusgo?sub_confirmation=1) · `acidmusgo@gmail.com`
