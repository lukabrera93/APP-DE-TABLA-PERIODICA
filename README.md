# Atomia — Tabla Periódica Interactiva

Aplicación educativa **100 % offline** diseñada para dispositivos móviles y escritorio, con los 118 elementos químicos, modelos moleculares y atómicos en 3D, gráficos interactivos de tendencias periódicas, modo de estudio personalizable y seguimiento de progreso.

**Desarrollado por Lucio Cabrera**

## Cómo publicar en GitHub Pages (sin errores)

Puedes publicarla de cualquiera de estas dos maneras:

### Opción 1: Carpeta `/docs` (más rápida)
1. En GitHub, abre **Settings → Pages**.
2. En **Build and deployment → Source**, elige **Deploy from a branch**.
3. Selecciona la rama **`main`** y la carpeta **`/docs`**, y guarda.

### Opción 2: GitHub Actions (compilación automática)
1. En GitHub, abre **Settings → Pages**.
2. En **Build and deployment → Source**, elige **GitHub Actions**.
3. La aplicación se compilará y publicará automáticamente con `.github/workflows/deploy.yml`.

> **Importante**: No selecciones la carpeta `/ (root)` en *Deploy from a branch*, porque la raíz contiene el código fuente TypeScript sin compilar. Usa `/docs` o **GitHub Actions**.
