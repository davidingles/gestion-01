# Gestión de Fábrica

Aplicación de escritorio para la gestión de una fábrica (clientes, proveedores, clichés, pedidos y trabajadores).

Cada sección dispone de un buscador en la barra superior: escribe para ver coincidencias dentro de la sección activa y pulsa el botón **ENTRAR** para abrir el registro encontrado en modo edición.

## Tecnologías

- **Frontend:** JavaScript (ES Modules) + Vite
- **Escritorio:** Tauri (Rust)
- **Backend:** Node.js + Express (API HTTP)
- **Base de datos:** PostgreSQL 17

## Estructura del proyecto

- `frontend/`: interfaz de usuario (HTML, CSS y JavaScript).
- `backend/`: API HTTP (Express) que se conecta a PostgreSQL.
- `database/`: scripts SQL para crear el esquema y cargar datos de ejemplo.
- `src-tauri/`: shell de Tauri (Rust) que empaqueta la interfaz como ejecutable de Windows.

## Requisitos

- Node.js y npm
- Rust (instalado con `rustup`)
- Microsoft C++ Build Tools (MSVC) para compilar el ejecutable
- PostgreSQL 17 (servicio de Windows: `postgresql-x64-17`)

> Nota: si `psql` o `createdb` no se encuentran, añade `C:\Program Files\PostgreSQL\17\bin` al PATH.

## Configuración del backend

1. Copia `backend/.env.example` como `backend/.env` y ajusta los valores reales.
2. Crea la base de datos y aplica el esquema con los datos de ejemplo:

```powershell
createdb -U postgres gestion_fabrica
npm run db:esquema
npm run db:datos
```

## Comandos

```powershell
# Frontend en el navegador (sin Tauri)
npm run dev:frontend

# Backend (API HTTP) en modo desarrollo (recarga automática)
npm run dev:backend

# Backend (API HTTP) en modo producción
npm run start:backend

# Frontend y backend a la vez (desarrollo)
npm run dev:todo

# Aplicación de escritorio (Tauri + frontend)
npm run dev

# Generar el ejecutable de Windows (.exe)
npm run build

# Base de datos: arrancar / detener el servicio de PostgreSQL (requiere terminal como administrador)
npm run db:start
npm run db:stop

# Base de datos: aplicar esquema y datos de ejemplo
npm run db:esquema
npm run db:datos
```
