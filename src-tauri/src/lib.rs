// Módulo principal de la librería de la aplicación Tauri

// Ejecuta la aplicación y lanza la ventana principal
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error al ejecutar la aplicación de Tauri");
}
