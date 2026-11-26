# Atomia — Tabla Periódica Interactiva

Aplicación educativa **100 % offline** diseñada para dispositivos móviles y escritorio, con los 118 elementos químicos, modelos moleculares y atómicos en 3D, gráficos interactivos de tendencias periódicas, modo de estudio personalizable y seguimiento de progreso.

**Desarrollado por Lucio Cabrera**

## Publicación en GitHub Pages

Este repositorio incluye el flujo automático `.github/workflows/deploy.yml` para compilar y publicar la aplicación sin errores:

1. Sube el proyecto a tu repositorio en GitHub (`main` o `master`).
2. En GitHub, ve a **Settings → Pages** y en **Build and deployment → Source** selecciona **GitHub Actions**.

## Desarrollo local

```bash
npm install
npm run dev
```

Compilación de producción:

```bash
npm run lint
npm run build
```
