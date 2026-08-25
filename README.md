# Gestión de Fábrica

Aplicación de escritorio para la gestión de una fábrica (clientes, proveedores, clichés, pedidos y trabajadores).

## Tecnologías

- **Frontend:** JavaScript (ES Modules) + Vite
- **Escritorio:** Tauri (Rust)
- **Base de datos:** PostgreSQL (en fases posteriores)

## Estructura del proyecto

- `frontend/`: interfaz de usuario (HTML, CSS y JavaScript).
- `src-tauri/`: shell de Tauri (Rust) que empaqueta la interfaz como ejecutable de Windows.
- La carpeta `backend/` y `database/` se añadirán cuando se conecte PostgreSQL.

## Requisitos

- Node.js y npm
- Rust (instalado con `rustup`)
- Microsoft C++ Build Tools (MSVC) para compilar el ejecutable

## Comandos

```powershell
# Ver la interfaz en el navegador (sin Tauri)
npm run dev:frontend

# Ejecutar la aplicación de escritorio (Tauri + frontend)
npm run dev

# Generar el ejecutable de Windows (.exe)
npm run build
```
# gestion-01
