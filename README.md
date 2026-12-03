# Biblioteca Clínica Comfamiliar 2.0 — base inicial

Esta carpeta contiene una primera base funcional de la interfaz institucional. Se construyó como una evolución modular de la aplicación existente, sin eliminar ni sustituir los archivos originales del repositorio.

## Archivos
- `index.html`: estructura y contenido de la página.
- `styles.css`: identidad visual adaptable a escritorio, tablet y móvil.
- `app.js`: navegación móvil, búsqueda, filtros y actividad educativa demostrativa.
- `data/catalogo.json`: esquema inicial para incorporar recursos documentales verificados.

## Publicación en GitHub Pages
1. Copiar los archivos de esta entrega a la raíz del repositorio (o probar primero en una rama `v2`).
2. Verificar que `index.html`, `styles.css` y `app.js` estén en la misma ubicación.
3. En GitHub, abrir **Settings → Pages**.
4. Seleccionar la rama de publicación y la carpeta `/ (root)`.
5. Guardar y esperar la publicación.
6. Probar búsqueda, filtros, navegación móvil y cuestionario desde el enlace publicado.

## Importante antes de publicar
- El catálogo contiene categorías generales, no documentos institucionales reales.
- No se han inventado enlaces, versiones, responsables, fechas ni estados de vigencia.
- La actividad del aula clínica es un ejemplo didáctico, no una recomendación asistencial.
- Como el sitio será público, publicar únicamente documentos con autorización institucional para divulgación.
- No incluir datos personales, historias clínicas, credenciales, documentos internos restringidos ni información confidencial.
- Cada recurso real debe tener fuente, entidad emisora, versión, fecha de aprobación/revisión, estado y responsable de validación.
- GitHub Pages es alojamiento estático: no proporciona por sí solo autenticación, perfiles, administración de usuarios ni analítica clínica privada.

## Próxima integración
Migrar las tarjetas desde `app.js` a `data/catalogo.json` y generar páginas de detalle para cada documento, con metadatos y enlace a la fuente oficial.
