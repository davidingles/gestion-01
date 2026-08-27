## Reglas:

## Antes de escribir o modificar código, sigue strictamente este orden:

1. Resume brevemente qué has entendido del prompt.
2. Muestra los pasos exactos de la implementación.
3. Si tienes dudas con respecto a las órdenes que has recibido, haz las preguntas necesarias para que el usuario te las resuelva.
4. Pide permiso antes de ejecutar cualquier código.

## Una vez hayas recibido permiso del usuario:

1. Prohibido minificar u ofuscar código.
2. Nombres de variables explícitos y descriptivos.
3. Nombres de archivos y carpetas en minúsculas y con guiones (kebab-case).
4. Variables y funciones en camelCase.
5. Constantes en UPPER_SNAKE_CASE.
6. Comentarios de código obligatorios y en español.
7. No usar estilos en línea, ni estilos en archivos .html.
8. Backend: CommonJS (require / module.exports).
9. Frontend: ES Modules (import / export).
10. Sigue estrictamente las reglas de formato ya definidas en los archivos de configuración de Prettier y .vscode existentes en el proyecto.
11. Todos los archivos generados deben crearse con codificación UTF-8 sin BOM.
12. El diseño debe ser siempre 'MOBILE FIRST'

## Restricciones:

1. Entorno: Windows 11 y PowerShell 7.
2. Rutas: Usa barras invertidas de Windows (\).
3. Usa comandos nativos de PowerShell.
4. No mostrar nunca en el chat código ni claves de acceso de bases de datos o de cualquier otra cosa. Las credenciales del backend se gestionarán exclusivamente mediante archivos .env locales (usando la librería dotenv) y se proveerá un archivo .env.example con valores ficticios.

## Estructura:

El proyecto debe mantenerse desacoplado:

1. El backend nunca debe depender de archivos del frontend (manifest, sw.js, iconos, etc.).
2. El frontend solo consume la API HTTP del backend.
3. Carpetas separadas para el frontend, backend y base de datos.

## Desarrollo de Backend y Funcionalidades

- **CRUD Completo desde el Inicio:** Cada vez que se cree o modifique un módulo del backend, se debe dejar terminado un CRUD completo (Create, Read, Update, Delete) con sus respectivas rutas, controladores y modelos desde la primera iteración. No dejes funciones a medias o marcadas como "TODO".
- **Funciones 100% Operativas:** Todas las funciones de JavaScript (JS/TS) deben ser completamente operativas, funcionales y lógicas. Evita el uso de código simulado (mocked), marcadores de posición (placeholders) o comentarios que deleguen la implementación real para el futuro.
- **Actualización de Comentarios:** Si una función sufre cambios en su lógica, parámetros o valor de retorno, debes actualizar inmediatamente sus comentarios y documentación asociada (como JSDoc) para que reflejen fielmente el estado actual del código.

## Automatización y Scripts

- **Script de Arranque Unificado ('npm run todo'):** Si el proyecto cuenta con un backend y un frontend, es obligatorio crear o mantener un script en el `package.json` raíz llamado `"run:todo"`. Este script debe ser capaz de levantar tanto el frontend como el backend de forma simultánea con un solo comando (por ejemplo, utilizando herramientas como `concurrently` o `npm-run-all` si es necesario).

## Documentación (README.md)

- **Mantenimiento Continuo del README:** El archivo `README.md` debe mantenerse actualizado de forma estricta. Cualquier cambio en la arquitectura, variables de entorno, dependencias críticas o flujos del sistema que requiera una actualización debe verse reflejado de inmediato en este archivo.
- **Instrucciones de Despliegue Claras:** El `README.md` debe mostrar de forma explícita y paso a paso cómo levantar el **frontend**, el **backend** y la **base de datos** siempre que estos componentes existan en el proyecto. Debe incluir los comandos necesarios, requisitos previos y configuraciones iniciales básicas.
