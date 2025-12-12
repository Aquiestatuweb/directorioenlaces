# 📘 Manual de Usuario - Directorio de Enlaces

## Índice

1. [Introducción](#introducción)
2. [Primeros Pasos](#primeros-pasos)
3. [Navegación por la Interfaz](#navegación-por-la-interfaz)
4. [Cómo Ver Enlaces](#cómo-ver-enlaces)
5. [Cómo Agregar un Nuevo Enlace](#cómo-agregar-un-nuevo-enlace)
6. [Cómo Editar un Enlace](#cómo-editar-un-enlace)
7. [Cómo Eliminar un Enlace](#cómo-eliminar-un-enlace)
8. [Cómo Filtrar por Categoría](#cómo-filtrar-por-categoría)
9. [Consejos y Mejores Prácticas](#consejos-y-mejores-prácticas)
10. [Solución de Problemas](#solución-de-problemas)

---

## Introducción

Bienvenido al **Directorio de Enlaces**, una herramienta sencilla y efectiva para organizar tus sitios web favoritos. Este manual te guiará paso a paso para que puedas aprovechar al máximo todas las funcionalidades de la aplicación.

### ¿Qué puedes hacer con esta aplicación?

✅ Guardar tus sitios web favoritos organizados por categorías  
✅ Agregar nuevos enlaces de forma rápida y sencilla  
✅ Editar la información de enlaces existentes  
✅ Eliminar enlaces que ya no necesites  
✅ Filtrar enlaces por categoría para encontrarlos fácilmente  
✅ Abrir cualquier enlace en una nueva pestaña del navegador  

---

## Primeros Pasos

### Acceder a la Aplicación

1. **Abre tu navegador web** (Chrome, Firefox, Safari, Edge, etc.)

2. **Navega a la aplicación:**
   - Si estás usando un servidor local, ve a `http://localhost:8000` (o el puerto que estés usando)
   - Si abriste el archivo directamente, busca el archivo `index.html` en tu computadora

3. **La página principal se cargará** mostrando el directorio de enlaces

### Primera Vista

Al abrir la aplicación por primera vez, verás:

```
┌─────────────────────────────────────────────────────┐
│  📖 Directorio de Enlaces                           │
│                                    [➕ Agregar Enlace]│
├─────────────────────────────────────────────────────┤
│  Filtrar: [Todas ▼] [Tecnología] [Noticias] ...    │
├─────────────────────────────────────────────────────┤
│                                                      │
│  💻 Tecnología                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │ GitHub                               [✏️] [🗑️] │  │
│  │ Plataforma de desarrollo colaborativo...     │  │
│  └──────────────────────────────────────────────┘  │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## Navegación por la Interfaz

### Elementos Principales

#### 1. Encabezado
- **Título**: "📖 Directorio de Enlaces"
- **Botón "Agregar Enlace"**: Para crear nuevos enlaces

#### 2. Barra de Filtros
- Lista de categorías disponibles
- Opción "Todas" para ver todos los enlaces

#### 3. Área de Enlaces
- Enlaces organizados por categoría
- Cada enlace muestra:
  - Icono de categoría
  - Título (clickeable)
  - Descripción
  - Botones de acción (Editar/Eliminar)

---

## Cómo Ver Enlaces

### Visualizar Todos los Enlaces

Por defecto, la aplicación muestra **todos** los enlaces organizados por categorías:

1. Los enlaces están agrupados bajo sus respectivas categorías
2. Cada categoría tiene un icono distintivo (💻, 📰, 📚, etc.)
3. Los enlaces se muestran con su título y descripción

### Abrir un Enlace

Para visitar un sitio web:

1. **Localiza el enlace** que deseas visitar
2. **Haz clic en el título** del enlace
3. El sitio web **se abrirá en una nueva pestaña** del navegador

**Ejemplo:**
```
┌────────────────────────────────────────┐
│ GitHub                      [✏️] [🗑️]  │
│ Plataforma de desarrollo colaborativo  │
└────────────────────────────────────────┘
       ↑
   Haz clic aquí
```

> 💡 **Nota**: Todos los enlaces se abren en una nueva pestaña para que no pierdas tu lugar en el directorio.

---

## Cómo Agregar un Nuevo Enlace

### Paso a Paso

**Paso 1: Abrir el Formulario**

1. Haz clic en el botón **"➕ Agregar Enlace"** en la parte superior derecha
2. Aparecerá un formulario emergente

**Paso 2: Completar la Información**

Rellena los siguientes campos:

1. **Título**: 
   - Nombre descriptivo del sitio web
   - Ejemplo: "Wikipedia"
   
2. **URL**:
   - Dirección web completa
   - **Debe comenzar con** `http://` o `https://`
   - Ejemplo: `https://www.wikipedia.org`
   
3. **Descripción**:
   - Breve explicación de qué trata el sitio
   - Ejemplo: "Enciclopedia libre en línea"
   
4. **Categoría**:
   - Selecciona la categoría más apropiada del menú desplegable
   - Opciones disponibles:
     - 💻 Tecnología
     - 📰 Noticias
     - 📚 Educación
     - 🎮 Entretenimiento
     - 👥 Redes Sociales

**Paso 3: Guardar**

1. Haz clic en el botón **"Guardar"**
2. El formulario se cerrará
3. El nuevo enlace aparecerá en la lista bajo su categoría

**Paso 4: Cancelar (Opcional)**

- Si cambias de opinión, haz clic en **"Cancelar"**
- El formulario se cerrará sin guardar cambios

### Ejemplo Práctico

```
Título: MDN Web Docs
URL: https://developer.mozilla.org
Descripción: Documentación para desarrolladores web
Categoría: 💻 Tecnología

[Guardar] [Cancelar]
```

### Validaciones Importantes

⚠️ **Campos Requeridos**: Todos los campos son obligatorios

⚠️ **Formato de URL**: La URL debe:
- Comenzar con `http://` o `https://`
- Ser una dirección válida
- Ejemplo correcto: `https://www.google.com`
- Ejemplo incorrecto: `google.com` ❌

---

## Cómo Editar un Enlace

### Modificar Información Existente

**Paso 1: Localizar el Enlace**

1. Busca el enlace que deseas editar en la lista
2. Identifícalo por su título

**Paso 2: Abrir el Editor**

1. Haz clic en el botón **"✏️ Editar"** a la derecha del enlace
2. Se abrirá el formulario con los datos actuales

**Paso 3: Modificar los Datos**

1. Cambia cualquier campo que necesites actualizar:
   - Título
   - URL
   - Descripción
   - Categoría

2. Los datos actuales aparecerán prellenados en el formulario

**Paso 4: Guardar los Cambios**

1. Haz clic en **"Guardar"**
2. Los cambios se aplicarán inmediatamente
3. El enlace se actualizará en su nueva categoría (si la cambiaste)

### Ejemplo de Edición

**Antes:**
```
┌────────────────────────────────────────┐
│ Ejemplo Sitio            [✏️] [🗑️]     │
│ Descripción antigua                    │
└────────────────────────────────────────┘
```

**Después de editar:**
```
┌────────────────────────────────────────┐
│ Sitio Actualizado        [✏️] [🗑️]     │
│ Nueva descripción mejorada             │
└────────────────────────────────────────┘
```

---

## Cómo Eliminar un Enlace

### Borrar un Enlace Permanentemente

**Paso 1: Localizar el Enlace**

1. Encuentra el enlace que deseas eliminar

**Paso 2: Hacer Clic en Eliminar**

1. Haz clic en el botón **"🗑️ Eliminar"** a la derecha del enlace

**Paso 3: Confirmar la Eliminación**

1. Aparecerá un cuadro de confirmación:
   ```
   ┌──────────────────────────────────────┐
   │ ⚠️ ¿Estás seguro?                    │
   │                                       │
   │ ¿Deseas eliminar este enlace?        │
   │ Esta acción no se puede deshacer.    │
   │                                       │
   │      [Cancelar]  [Confirmar]         │
   └──────────────────────────────────────┘
   ```

2. **Haz clic en "Confirmar"** para eliminar el enlace
3. **Haz clic en "Cancelar"** si cambiaste de opinión

**Paso 4: Resultado**

- El enlace desaparecerá de la lista inmediatamente
- La acción no se puede deshacer

> ⚠️ **Advertencia**: Una vez eliminado, el enlace se borra permanentemente. Asegúrate de que realmente quieres eliminarlo antes de confirmar.

---

## Cómo Filtrar por Categoría

### Ver Enlaces de una Categoría Específica

**Método 1: Menú Desplegable**

1. Localiza el **selector de categorías** en la parte superior
2. Haz clic en el menú desplegable
3. Selecciona la categoría que deseas ver:
   - Todas
   - 💻 Tecnología
   - 📰 Noticias
   - 📚 Educación
   - 🎮 Entretenimiento
   - 👥 Redes Sociales

**Método 2: Botones de Categoría**

1. Haz clic directamente en el botón de la categoría
2. La vista se filtrará automáticamente

### Resultado del Filtro

Cuando seleccionas una categoría:
- Solo se mostrarán los enlaces de esa categoría
- Los demás enlaces quedarán ocultos
- El encabezado mostrará la categoría activa

### Volver a Ver Todas las Categorías

1. Selecciona **"Todas"** en el menú de filtros
2. Todos los enlaces volverán a mostrarse

### Ejemplo Visual

**Filtro "Todas":**
```
💻 Tecnología (3 enlaces)
📰 Noticias (2 enlaces)
📚 Educación (2 enlaces)
```

**Filtro "Tecnología":**
```
💻 Tecnología (3 enlaces)
```

---

## Consejos y Mejores Prácticas

### 📝 Escribir Buenos Títulos

✅ **Hazlo**: Usa nombres descriptivos y claros
- "Wikipedia - Enciclopedia Libre"
- "GitHub - Repositorios de Código"

❌ **Evita**: Títulos vagos o genéricos
- "Sitio web"
- "Link 1"

### 🔗 URLs Correctas

✅ **Hazlo**: Incluye el protocolo completo
- `https://www.ejemplo.com`
- `http://ejemplo.org`

❌ **Evita**: URLs incompletas
- `ejemplo.com`
- `www.ejemplo.com`

### 📄 Descripciones Útiles

✅ **Hazlo**: Describe qué ofrece el sitio
- "Tutoriales gratuitos de programación en español"
- "Noticias tecnológicas actualizadas diariamente"

❌ **Evita**: Descripciones vacías o redundantes
- "Un sitio web"
- "Enlace"

### 🗂️ Organización por Categorías

**Consejos:**
- Asigna cada enlace a la categoría más relevante
- Si un sitio podría estar en varias categorías, elige la principal
- Mantén las categorías balanceadas

**Ejemplo de buena organización:**
```
💻 Tecnología
  - GitHub (desarrollo)
  - Stack Overflow (programación)

📚 Educación
  - Coursera (cursos online)
  - Khan Academy (aprendizaje gratuito)
```

---

## Solución de Problemas

### El enlace no se abre

**Problema**: Al hacer clic en un enlace, no pasa nada

**Soluciones:**
1. Verifica que la URL esté completa y correcta
2. Asegúrate de que incluye `http://` o `https://`
3. Comprueba tu conexión a Internet
4. Intenta abrir la URL directamente en el navegador

### No puedo agregar un nuevo enlace

**Problema**: El botón "Guardar" no funciona

**Soluciones:**
1. Verifica que **todos los campos** estén completados
2. Asegúrate de que la URL tenga el formato correcto
3. Comprueba que hayas seleccionado una categoría
4. Intenta recargar la página

### Los cambios no se guardan

**Problema**: Al recargar la página, mis cambios desaparecen

**Soluciones:**
1. Verifica que tu navegador permita localStorage
2. No uses modo incógnito/privado
3. Comprueba que no hayas limpiado los datos del navegador
4. Asegúrate de hacer clic en "Guardar" antes de cerrar

### El filtro no funciona

**Problema**: Al seleccionar una categoría, no se filtran los enlaces

**Soluciones:**
1. Recarga la página
2. Verifica que JavaScript esté habilitado en tu navegador
3. Intenta seleccionar "Todas" y luego la categoría deseada

### Errores al eliminar

**Problema**: No puedo eliminar un enlace

**Soluciones:**
1. Asegúrate de confirmar la eliminación en el cuadro de diálogo
2. Verifica que no haya errores en la consola del navegador
3. Intenta recargar la página y vuelve a intentarlo

### La página no carga

**Problema**: La aplicación no se abre o muestra un error

**Soluciones:**
1. Verifica que todos los archivos estén en su lugar:
   - `index.html`
   - `css/styles.css`
   - `js/app.js`
   - `js/data.js`
   - `data/enlaces.json`

2. Si usas un servidor local, asegúrate de que esté ejecutándose
3. Revisa la consola del navegador (F12) para ver errores específicos

---

## Preguntas Frecuentes

### ¿Puedo tener el mismo enlace en varias categorías?

No, cada enlace solo puede estar en una categoría. Si necesitas el mismo sitio en varias categorías, deberás agregarlo varias veces con títulos ligeramente diferentes.

### ¿Cuántos enlaces puedo agregar?

No hay un límite específico, pero ten en cuenta que todos se almacenan en tu navegador. Un número excesivo podría afectar el rendimiento.

### ¿Puedo exportar mis enlaces?

En la versión actual, los datos se guardan en tu navegador. Para una versión futura, se podría agregar funcionalidad de exportación/importación.

### ¿Los enlaces se sincronizan entre dispositivos?

No, los enlaces se almacenan localmente en cada navegador. No hay sincronización entre dispositivos.

### ¿Puedo personalizar las categorías?

Sí, pero requiere editar el archivo `data/enlaces.json` manualmente. Consulta el [README.md](README.md) para más detalles.

---

## Contacto y Ayuda

Si encuentras problemas o tienes sugerencias:

1. Revisa primero la sección de [Solución de Problemas](#solución-de-problemas)
2. Consulta el [README.md](README.md) para documentación técnica
3. Reporta problemas o sugiere mejoras al administrador del proyecto

---

**¡Disfruta organizando tus enlaces favoritos! 🎉**
