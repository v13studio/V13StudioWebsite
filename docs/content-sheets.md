# Contenido editable desde Google Sheets

La web lee proyectos, equipo y stats de una hoja de Google Sheets publicada como CSV.
Editas la hoja → la web se actualiza sola en ≤10 minutos. Sin deploys.

## Crear la hoja (una sola vez)

1. Crea un documento en Google Sheets con cuatro pestañas: `projects`, `team`, `stats`, `posts`.
2. Primera fila de cada pestaña = cabeceras EXACTAS (en minúsculas):

   **projects**: `id`, `title`, `year`, `color`, `tags`, `url`, `category_en`, `category_es`, `category_ca`, `description_en`, `description_es`, `description_ca`
   - Opcionales: `image` (portada de la tarjeta en `/work` y en la home) y, solo en la ficha desplegada de `/work`, `client`, `role_en`, `role_es`, `role_ca`, `challenge_en`, `challenge_es`, `challenge_ca`, `result_en`, `result_es`, `result_ca`
   - Una columna por idioma: `category_en/es/ca` en una sola cabecera no se lee y la celda sale vacía.
   - `tags`: separadas por comas (`React Native, NestJS`)
   - `color`: hex (`#8B5CF6`)
   - `url`: opcional, enlace público al proyecto (web o ficha de tienda). Siempre con `https://`: sin él el navegador lo trata como ruta relativa de la web. Con la celda vacía, «Ver proyecto» en la home lleva a `/work`.
   - `image`: opcional, URL de la imagen o ruta bajo `public/` (`/projects/<id>.webp`). En 16:9 y con lo importante centrado: la tarjeta grande de `/work` recorta los lados. Si es una ruta de `public/`, el fichero tiene que estar desplegado antes de escribirla en la hoja.
   - `description_*`: cabe en la tarjeta del carrusel de la home hasta unos 170 caracteres.
   - El orden de las filas es el orden en la web; la primera ocupa la tarjeta grande de `/work`.
   - Una fila sin `id` o `title` se ignora.

   **team**: `initials`, `color`, `role_en`, `role_es`, `role_ca`

   **stats**: `value`, `label_en`, `label_es`, `label_ca`

   **posts**: `slug`, `date`, `author`, `tags`, `readingTime`, `status`, `title_en`, `title_es`, `title_ca`, `description_en`, `description_es`, `description_ca`, `body_en`, `body_es`, `body_ca`, `sources`, `created_at`
   - `status`: solo se muestra si `status=published`. Las filas con `status=draft` se ignoran.
   - `tags`: separadas por comas (`AI, Next.js`).
   - `body_*`: texto Markdown básico (`## Heading` → h2, párrafos separados por línea en blanco → párrafos).
   - `localized` lee `<campo>_<locale>` con fallback a `<campo>_en` si la celda está vacía.

3. Para CADA pestaña: Archivo → Compartir → Publicar en la web → selecciona la pestaña →
   formato "Valores separados por comas (.csv)" → Publicar. Copia la URL resultante
   (termina en `output=csv`).

## Configurar las URLs

Pon cada URL en su variable de entorno (local: `.env.local`; producción: Vercel →
Settings → Environment Variables):

- `SHEETS_PROJECTS_CSV_URL`
- `SHEETS_TEAM_CSV_URL`
- `SHEETS_STATS_CSV_URL`
- `SHEETS_POSTS_CSV_URL`

Tras añadirlas en Vercel hace falta UN deploy (solo esta vez). Después, editar la hoja
nunca requiere deploy.

## Comportamiento

- Sin proyectos (pestaña vacía): la sección Portfolio, el enlace "Work" del menú y el
  botón del hero desaparecen. Aparecen solos al añadir la primera fila.
- Si Google Sheets no responde, la web sirve el último contenido cacheado. Nunca rompe.
- Si falta una traducción, se usa la columna `_en` como respaldo.

## Formulario de contacto (SMTP IONOS)

Variables (local: `.env.local`; producción: Vercel): `SMTP_HOST`, `SMTP_PORT`,
`SMTP_USER`, `SMTP_PASS`, `CONTACT_TO`. Plantilla en `.env.example`.
La contraseña es la del buzón de correo IONOS (crea el buzón en el panel de IONOS si
no existe).
