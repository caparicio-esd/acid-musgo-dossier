# AcidMusgø — Web Dossier (Astro)

Web estática del dossier de presentación y contratación de **AcidMusgø**, preparada con gráfica neutra base para iterar contenido primero y aplicar la dirección de arte después.

## Desarrollo local

```bash
npm install
npm run dev
```

Build de producción y vista previa:

```bash
npm run build
npm run preview
```

## Estructura principal

- `src/data/dossier.ts` — Todo el contenido del dossier (textos, integrantes, vídeos, hitos, rider y contacto) centralizado en un único archivo.
- `src/styles/theme.css` — Tokens y estilos de la gráfica neutra base (pensado para cambiar la identidad visual fácilmente).
- `src/components/` — Secciones modulares (`Nav`, `Hero`, `AboutSection`, `BandSection`, `MediaSection`, `LiveSection`, `RiderSection`, `ContactSection`).
- `.github/workflows/deploy.yml` — Despliegue automático a GitHub Pages al hacer push a `main`.

## Despliegue en GitHub Pages

1. Crea un repositorio en GitHub y sube la rama `main`:
   ```bash
   git add .
   git commit -m "Initial neutral dossier"
   git branch -M main
   git remote add origin <URL-DE-TU-REPO>
   git push -u origin main
   ```
2. En GitHub, entra en **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. El workflow detecta automáticamente el dominio y el `base` del repositorio (tanto en `usuario.github.io/repo` como si más adelante conectas un dominio propio).
