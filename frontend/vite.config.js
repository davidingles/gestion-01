import { defineConfig } from "vite";

// Configuración de Vite para el frontend de la aplicación de gestión
export default defineConfig({
  // Evita que Vite borre el terminal en cada recarga durante el desarrollo
  clearScreen: false,
  server: {
    // Puerto fijo que Tauri espera durante el desarrollo
    port: 1420,
    strictPort: true,
  },
  build: {
    // Carpeta de salida para los archivos de producción
    outDir: "dist",
  },
});
