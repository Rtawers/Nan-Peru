# Ñan Perú - Guía Turística Interactiva 🗺️🇵🇪

![Ñan Perú Mockup](URL_DE_UNA_IMAGEN_DE_TU_APP)

> Aplicación híbrida de guía turística para destinos culturales de Perú, desarrollada con Ionic y Angular (Standalone Components). Este proyecto es una simulación de alta fidelidad creada para un concurso/presentación académica.

## ✨ Características Implementadas

-   **Flujo de Autenticación Completo:** Login y Registro con validación de formularios.
-   **Navegación Robusta:** Barra de pestañas principal y menú lateral deslizable.
-   **Dashboard Dinámico:** Carga de datos simulados desde archivos JSON (itinerario, lugares populares).
-   **Planificador de Rutas Inteligente:** Genera rutas personalizadas basadas en el presupuesto seleccionado, mostrando el resultado en una nueva página con mapa.
-   **Mapas Interactivos:** Implementación de **Leaflet** para mostrar la ubicación de lugares y las paradas de una ruta generada.
-   **Flujo de Pago y Reservas Simulado:**
    -   Selección de planes de suscripción.
    -   Proceso de pago multi-paso que maneja diferentes métodos (Tarjeta, Yape/Plin).
    -   Gestión de "Mis Reservas" con estados (pendiente, confirmado, cancelado) y acciones interactivas.
-   **Mensajería Simulada:** Bandeja de entrada y pantalla de chat interactiva.
-   **Diseño Profesional:** Interfaz pulcra y moderna, con efectos de carga "esqueleto" y transiciones de página.

## 🛠️ Stack Tecnológico

-   **Framework Principal:** [Ionic 7+](https://ionicframework.com/) con [Angular 17+](https://angular.io/) (Standalone Components).
-   **Lenguaje:** [TypeScript](https://www.typescriptlang.org/).
-   **Estilos:** SCSS.
-   **Mapas:** [Leaflet](https://leafletjs.com/).
-   **Plataforma Nativa:** [Capacitor](https://capacitorjs.com/) para Android.

## 🚀 Cómo Ejecutar el Proyecto

Sigue estos pasos para levantar el proyecto en un entorno de desarrollo.

### Prerrequisitos
*   Node.js (LTS recomendado)
*   Ionic CLI (`npm install -g @ionic/cli`)
*   Git

### Instalación y Ejecución Web

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/Rtawers/Nan-Peru.git
    cd Nan-Peru
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Ejecutar en el navegador para pruebas:**
    ```bash
    ionic serve
    ```

### Ejecución en Dispositivo Android

(Requiere tener [Android Studio](https://developer.android.com/studio) instalado y un dispositivo/emulador configurado)

1.  **Construir la aplicación web:**
    ```bash
    ionic build
    ```

2.  **Añadir y sincronizar la plataforma Android:**
    ```bash
    npx cap add android
    npx cap sync android
    ```

3.  **Abrir en Android Studio y ejecutar:**
    ```bash
    npx cap open android
    ```
    Dentro de Android Studio, selecciona tu dispositivo y presiona "Run".

---
*Este proyecto fue desarrollado por Daniel Rodriguez Torres.*
