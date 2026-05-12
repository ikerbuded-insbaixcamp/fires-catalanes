# 🎡 Fires de Catalunya 2026

Este proyecto es una aplicación web desarrollada en **Angular** que permite explorar, filtrar y gestionar las ferias y fiestas tradicionales de Cataluña. Ofrece una experiencia de usuario moderna, rápida y totalmente adaptada a dispositivos móviles.

## 🚀 Funcionalidades Principales

### 1. Dashboard de Inicio (Home)

- **Destacados:** Una sección superior que muestra automáticamente tus ferias favoritas para un acceso rápido.
- **Explorador General:** Listado completo de todas las ferias disponibles en el sistema.

### 2. Sistema de Favoritos

- **Persistencia:** Gestión de favoritos mediante `LocalStorage`, lo que permite que tus preferencias se mantengan incluso después de cerrar el navegador.
- **Interactividad:** Botones de acción rápida (icono de corazón) para añadir o quitar ferias de tu lista personal.
- **Vista dedicada:** Apartado específico para visualizar exclusivamente las ferias marcadas como favoritas.

### 3. Filtrado por Comarcas (Selector)

- **Sidebar (Desktop):** Navegación lateral fija con scroll independiente para explorar todas las comarcas.
- **Menú Desplegable (Mobile):** Selector optimizado para pantallas pequeñas que permite filtrar sin perder espacio en pantalla.
- **Filtrado dinámico:** Actualización instantánea de la lista según la comarca seleccionada.

### 4. Ficha Técnica Detallada

- Vista individual para cada feria con información extendida:
  - **Metadata:** Sector, periodicidad e ID de actividad.
  - **Contacto:** Enlaces directos a web, email y teléfono del organizador.
  - **Ubicación:** Detalles específicos de municipio y localización física.
  - **Descripción:** Listado de productos y actividades principales.

## 🛠️ Tecnologías Utilizadas

- **Angular:** Uso de componentes _Standalone_ para una arquitectura más ligera y modular.
- **Flujo de control moderno:** Implementación de las nuevas directivas `@if`, `@for` y `@empty`.
- **Bootstrap 5:** Framework para el diseño _Responsive_ y componentes de UI (cards, dropdowns, badges).
- **TypeScript:** Tipado estricto para asegurar la integridad de los datos de las ferias.
- **FontAwesome:** Iconografía profesional para una interfaz intuitiva.

## 📱 Diseño Responsive (Mobile First)

La aplicación ha sido diseñada pensando primero en dispositivos móviles:

- El menú de navegación se adapta para mostrar solo iconos en pantallas pequeñas.
- Las secciones de favoritos utilizan un scroll horizontal fluido.
- Los títulos y contenedores ajustan su tamaño dinámicamente para garantizar la legibilidad.

## 📂 Estructura del Proyecto

```text
src/app/
├── model/           # Definición de interfaces (Fair.ts) y datos (JSON)
├── view/
│   ├── elements/    # Componentes reutilizables (Listados, Detalle, etc.)
│   └── layout/      # Componentes estructurales (Header)
├── app.routes.ts    # Configuración del sistema de navegación
├── app.ts           # Lógica principal y gestión de estado
└── app.html         # Estructura principal del Dashboard
```
