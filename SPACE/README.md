# SPACE — NEON RIFT 4.4.0

Videojuego FPS 3D de supervivencia espacial con hordas, enemigos, jefes, cuatro armas, cargadores, reservas y cajas de munición. Motor Babylon.js 7.54.3.

## Ejecutar localmente

Desde la raíz del repositorio:

```bash
cd SPACE
npm install
npm run build
```

El sitio compilado queda en `SPACE/dist`. Para probarlo, serví esa carpeta con un servidor HTTP local.

## Publicar en GitHub Pages

El workflow `.github/workflows/space-pages.yml` compila este proyecto y publica `SPACE/dist`. En GitHub, configurá Settings → Pages → Build and deployment → Source: GitHub Actions.

## Controles

- WASD: moverse.
- Mouse: apuntar.
- Click izquierdo: disparar.
- 1–4: cambiar arma.
- R: recargar.
- Shift: correr/esquivar.
- E: pulso de choque.
- F: rescatar superviviente.
- Esc: pausar.
