# Fichaje Manterola

App web instalable (PWA) para registrar las horas trabajadas en Manterola durante la campaña de Navidad (24/11/2026 – 06/01/2027) y calcular las horas extra a 11 €/h.

- Se publica con GitHub Pages desde la rama `main`: https://alecumberrii.github.io/fichaje-manterola/
- Los datos no están en este repositorio: los días fichados y el salario se guardan solo en el móvil (almacenamiento del navegador).
- El salario bruto anual se escribe una vez en «Ajustes».
- «Ajustes» permite exportar e importar una copia de seguridad (archivo `.json`).
- Funciona sin conexión gracias al service worker (`sw.js`). Las librerías del PDF (`vendor/`) y las tipografías (`fonts/`) van incluidas.

Para publicar un cambio: edita `index.html`, sube el número de `CACHE` en `sw.js` y haz commit en `main`.

Licencias: jsPDF y jsPDF-AutoTable (MIT, en `vendor/`); Libre Franklin y JetBrains Mono (SIL OFL 1.1, en `fonts/`).
