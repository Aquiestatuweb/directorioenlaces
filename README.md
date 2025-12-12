# 📖 Directorio de Enlaces

## 📋 Descripción

**Directorio de Enlaces** es una aplicación web simple y eficiente que permite a los usuarios crear, organizar y acceder a una colección de enlaces URLs organizados por categorías. Los visitantes pueden registrar nuevos enlaces, seleccionar categorías apropiadas, y navegar por el directorio de forma intuitiva.

## ✨ Características Principales

- ✅ **Visualización de Enlaces**: Muestra todos los enlaces organizados por categorías
- ✅ **Registro de URLs**: Los visitantes pueden agregar nuevos enlaces fácilmente
- ✅ **Categorización**: Sistema de categorías predefinidas con iconos visuales
- ✅ **Apertura en Nueva Pestaña**: Todos los enlaces se abren en una nueva pestaña del navegador
- ✅ **CRUD Completo**: Crear, Leer, Actualizar y Eliminar enlaces
- ✅ **Filtrado por Categoría**: Filtra los enlaces según la categoría seleccionada
- ✅ **Base de Datos JSON**: Utiliza un archivo JSON local como almacenamiento de datos
- ✅ **100% Vanilla JavaScript**: Sin dependencias externas, solo HTML, CSS y JavaScript puro

## 🚀 Instalación y Configuración

### Prerrequisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, para desarrollo)

### Instalación

1. **Clona o descarga el proyecto** en tu computadora

2. **Estructura del proyecto:**
```
directorio-enlaces/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos de la aplicación
├── js/
│   ├── app.js              # Lógica principal de la aplicación
│   └── data.js             # Gestión de datos JSON
├── data/
│   └── enlaces.json        # Base de datos JSON (MOCK)
├── README.md               # Este archivo
└── MANUAL_USUARIO.md       # Manual detallado para usuarios
```

3. **Ejecutar la aplicación:**

   - **Opción 1 - Servidor Local Simple:**
     ```bash
     # Si tienes Python instalado:
     python -m http.server 8000
     
     # Luego abre en tu navegador:
     # http://localhost:8000
     ```

   - **Opción 2 - Live Server (VS Code):**
     - Instala la extensión "Live Server" en VS Code
     - Haz clic derecho en `index.html`
     - Selecciona "Open with Live Server"

   - **Opción 3 - Directamente:**
     - Abre el archivo `index.html` directamente en tu navegador
     - **Nota:** Algunas funcionalidades pueden requerir un servidor local

## 📊 Estructura de la Base de Datos JSON

El archivo `data/enlaces.json` contiene toda la información de categorías y enlaces:

```json
{
  "categorias": [
    {
      "id": 1,
      "nombre": "Tecnología",
      "icono": "💻"
    }
  ],
  "enlaces": [
    {
      "id": 1,
      "titulo": "GitHub",
      "url": "https://github.com",
      "descripcion": "Plataforma de desarrollo colaborativo",
      "categoriaId": 1,
      "fechaCreacion": "2025-12-12T09:00:00Z"
    }
  ]
}
```

### Campos de las Categorías

| Campo   | Tipo   | Descripción                          |
|---------|--------|--------------------------------------|
| id      | Number | Identificador único de la categoría  |
| nombre  | String | Nombre de la categoría               |
| icono   | String | Emoji que representa la categoría    |

### Campos de los Enlaces

| Campo         | Tipo   | Descripción                              |
|---------------|--------|------------------------------------------|
| id            | Number | Identificador único del enlace           |
| titulo        | String | Título descriptivo del enlace            |
| url           | String | URL completa del sitio web               |
| descripcion   | String | Descripción breve del enlace             |
| categoriaId   | Number | ID de la categoría a la que pertenece    |
| fechaCreacion | String | Fecha y hora de creación (formato ISO)   |

## 🎯 Funcionalidades

### 1. Visualizar Enlaces
- Al cargar la página, se muestran todos los enlaces organizados por categorías
- Cada enlace muestra su título, descripción y categoría
- Los enlaces incluyen el icono de su categoría correspondiente

### 2. Registrar Nuevo Enlace
- Haz clic en el botón "➕ Agregar Enlace"
- Completa el formulario con:
  - Título del enlace
  - URL (debe incluir http:// o https://)
  - Descripción
  - Categoría (seleccionar del menú desplegable)
- Haz clic en "Guardar" para agregar el enlace

### 3. Editar Enlace
- Haz clic en el botón "✏️ Editar" del enlace que deseas modificar
- Actualiza la información en el formulario
- Haz clic en "Guardar" para aplicar los cambios

### 4. Eliminar Enlace
- Haz clic en el botón "🗑️ Eliminar" del enlace que deseas borrar
- Confirma la acción en el cuadro de diálogo
- El enlace será eliminado de la base de datos

### 5. Filtrar por Categoría
- Selecciona una categoría del menú de filtros
- La vista mostrará solo los enlaces de esa categoría
- Selecciona "Todas" para ver todos los enlaces

### 6. Abrir Enlaces
- Haz clic en el título de cualquier enlace
- El sitio se abrirá en una nueva pestaña del navegador (`target="_blank"`)

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica de la aplicación
- **CSS3**: Estilos modernos y diseño responsive
- **JavaScript (ES6+)**: Lógica de la aplicación y manipulación del DOM
- **JSON**: Almacenamiento local de datos

## 📖 Arquitectura de la Aplicación

### Módulo de Datos (`js/data.js`)
- Gestiona la lectura y escritura del archivo JSON
- Proporciona funciones para operaciones CRUD
- Mantiene el estado de la aplicación en memoria

### Módulo Principal (`js/app.js`)
- Controla la interfaz de usuario
- Gestiona eventos del usuario
- Renderiza los componentes dinámicamente
- Coordina las operaciones con el módulo de datos

### Persistencia de Datos
```javascript
// Estructura de almacenamiento
localStorage.setItem('enlaces', JSON.stringify(data));

// Los cambios se persisten en tiempo real
// Al recargar la página, se recuperan desde localStorage
```

## 🔧 Personalización

### Agregar Nuevas Categorías

Edita el archivo `data/enlaces.json` y agrega una nueva categoría:

```json
{
  "id": 6,
  "nombre": "Tu Categoría",
  "icono": "🎨"
}
```

### Modificar Estilos

Los estilos se encuentran en `css/styles.css`. Puedes personalizar:
- Colores del tema
- Tipografía
- Espaciado y diseño
- Animaciones y transiciones

### Extender Funcionalidades

El código está estructurado de forma modular para facilitar extensiones:
- Agregar búsqueda de enlaces
- Implementar favoritos
- Añadir estadísticas de uso
- Exportar/importar enlaces

## 📱 Responsive Design

La aplicación está optimizada para diferentes dispositivos:
- 📱 **Móviles**: Diseño adaptado para pantallas pequeñas
- 💻 **Tablets**: Layout optimizado para pantallas medianas
- 🖥️ **Desktop**: Experiencia completa con todas las funcionalidades

## 🔒 Limitaciones Importantes

⚠️ **Importante**: Esta aplicación utiliza `localStorage` para persistir los datos. Esto significa que:

- Los datos se almacenan en el navegador del usuario
- No hay sincronización entre diferentes dispositivos
- Limpiar los datos del navegador eliminará todos los enlaces
- No es adecuado para aplicaciones en producción con múltiples usuarios

Para una aplicación en producción, considera implementar:
- Un backend con base de datos real (PostgreSQL, MongoDB, etc.)
- API REST para operaciones CRUD
- Autenticación de usuarios
- Sincronización en la nube

## 📚 Documentación Adicional

Para instrucciones detalladas de uso, consulta el [Manual de Usuario](MANUAL_USUARIO.md).

## 🤝 Contribuciones

Este proyecto es parte de un ejercicio de aprendizaje. Siéntete libre de:
- Mejorar el código
- Agregar nuevas funcionalidades
- Reportar problemas
- Sugerir mejoras

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Proyecto creado como demostración de aplicación CRUD con Vanilla JavaScript.

---

**¿Necesitas ayuda?** Consulta el [Manual de Usuario](MANUAL_USUARIO.md) para instrucciones detalladas paso a paso.
