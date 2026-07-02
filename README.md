# LyR SAC Portafolio v2

Migración del portafolio estático a Astro. La versión anterior queda intacta en `../portafolio_v1`.

## Comandos

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Estructura

```text
public/              Assets estáticos migrados
src/components/      Componentes Astro e islas con JS mínimo
src/data/            Contenido compartido de sitio, servicios y proyectos
src/layouts/         Layout base con SEO
src/pages/           Rutas públicas y redirecciones legacy
src/styles/          Estilos globales responsive
```

## Rutas

- `/`
- `/servicios/`
- `/portafolio/`
- `/contacto/`
- `/Servicios.dc.html`, `/Portafolio.dc.html`, `/Contacto.dc.html` redirigen a las rutas nuevas.

## Docker

```sh
docker build -t lyr-portafolio-v2 .
docker run --rm -p 8080:80 lyr-portafolio-v2
```
