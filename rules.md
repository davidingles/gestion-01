Reglas:
Antes de escribir o modificar código, sigue strictamente este orden:
1. Resume brevemente qué has entendido del prompt.
2. Muestra los pasos exactos de la implementación.
3. Si tienes dudas con respecto a las órdenes que has recibido, haz las preguntas necesarias para que el usuario te las resuelva.
4. Pide permiso antes de ejecutar cualquier código.

Una vez hayas recibido permiso del usuario:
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

Restricciones:
1. Entorno: Windows 11 y PowerShell 7.
2. Rutas: Usa barras invertidas de Windows (\).
3. Usa comandos nativos de PowerShell.
4. No mostrar nunca en el chat código ni claves de acceso de bases de datos o de cualquier otra cosa. Las credenciales del backend se gestionarán exclusivamente mediante archivos .env locales (usando la librería dotenv) y se proveerá un archivo .env.example con valores ficticios.

Estructura:
El proyecto debe mantenerse desacoplado:
1. El backend nunca debe depender de archivos del frontend (manifest, sw.js, iconos, etc.).
2. El frontend solo consume la API HTTP del backend.
3. Carpetas separadas para el frontend, backend y base de datos.
