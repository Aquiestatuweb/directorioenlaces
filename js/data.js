/**
 * =============================================
 * 📖 Directorio de Enlaces - Módulo de Datos
 * =============================================
 * 
 * Este módulo gestiona todas las operaciones de datos:
 * - Carga inicial de datos desde API REST
 * - Operaciones CRUD (Crear, Leer, Actualizar, Eliminar)
 * - Comunicación con servidor Node.js
 */

// URL base para la API
// Apuntamos directamente al puerto 3000 para permitir el uso desde Live Server o archivo local
const API_BASE = 'http://localhost:3000/api';

/**
 * Clase DataManager - Gestiona todas las operaciones de datos
 */
class DataManager {
    constructor() {
        this.data = { categorias: [], enlaces: [] };
    }

    /**
     * Realiza una petición fetch con manejo de errores
     */
    async hacerPeticion(url, opciones = {}) {
        try {
            const respuesta = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...opciones.headers
                },
                ...opciones
            });

            if (!respuesta.ok) {
                throw new Error(`HTTP ${respuesta.status}: ${respuesta.statusText}`);
            }

            return await respuesta.json();
        } catch (error) {
            console.error(`Error en petición ${url}:`, error);
            throw error;
        }
    }

    /**
     * Inicializa el módulo de datos
     * Carga datos desde la API
     */
    async inicializar() {
        try {
            // Intentar conectar con la API
            const datos = await this.hacerPeticion(`${API_BASE}/datos`);
            this.data = datos;
            console.log('✅ Conexión establecida con el servidor API');
        } catch (error) {
            console.error('❌ No se pudo conectar a la API.');
            console.error('ℹ️ Asegúrate de ejecutar "node server.js" en la terminal.');
            // No cargamos datos locales ni localStorage, forzamos el error
            // para que el usuario sepa que necesita el servidor.
            alert('Error: No se pudo conectar con el servidor.\n\nPor favor ejecuta "node server.js" en la terminal para guardar los cambios en el archivo JSON.');
            this.data = { categorias: [], enlaces: [] };
        }
    }

    /**
     * Recarga los datos desde la API
     */
    async recargarDatos() {
        await this.inicializar();
        return this.data;
    }

    // ==========================================
    // OPERACIONES CON CATEGORÍAS
    // ==========================================

    obtenerCategorias() {
        return this.data.categorias;
    }

    obtenerCategoriaPorId(id) {
        return this.data.categorias.find(cat => cat.id === id) || null;
    }

    // ==========================================
    // OPERACIONES CRUD CON ENLACES
    // ==========================================

    obtenerEnlaces() {
        return this.data.enlaces;
    }

    obtenerEnlacesPorCategoria(categoriaId = null) {
        if (categoriaId === null) {
            return this.data.enlaces;
        }
        return this.data.enlaces.filter(enlace => enlace.categoriaId === categoriaId);
    }

    obtenerEnlacePorId(id) {
        return this.data.enlaces.find(enlace => enlace.id === id) || null;
    }

    obtenerEnlacesAgrupados(filtroCategoria = null) {
        const categoriasConEnlaces = [];

        for (const categoria of this.data.categorias) {
            if (filtroCategoria !== null && categoria.id !== filtroCategoria) {
                continue;
            }

            const enlacesCategoria = this.data.enlaces.filter(
                enlace => enlace.categoriaId === categoria.id
            );

            if (enlacesCategoria.length > 0) {
                categoriasConEnlaces.push({
                    categoria: categoria,
                    enlaces: enlacesCategoria
                });
            }
        }

        return categoriasConEnlaces;
    }

    /**
     * Crea un nuevo enlace usando la API
     */
    async crearEnlace(datosEnlace) {
        const nuevoEnlace = {
            titulo: datosEnlace.titulo.trim(),
            url: datosEnlace.url.trim(),
            descripcion: datosEnlace.descripcion.trim(),
            categoriaId: parseInt(datosEnlace.categoriaId)
        };

        try {
            const enlaceCreado = await this.hacerPeticion(`${API_BASE}/enlaces`, {
                method: 'POST',
                body: JSON.stringify(nuevoEnlace)
            });
            this.data.enlaces.push(enlaceCreado);
            return enlaceCreado;
        } catch (error) {
            console.error('Error API create:', error);
            throw error;
        }
    }

    /**
     * Actualiza un enlace existente usando la API
     */
    async actualizarEnlace(id, datosActualizados) {
        const indice = this.data.enlaces.findIndex(e => e.id === id);
        if (indice === -1) return null;

        const enlaceActualizado = {
            ...this.data.enlaces[indice],
            titulo: datosActualizados.titulo.trim(),
            url: datosActualizados.url.trim(),
            descripcion: datosActualizados.descripcion.trim(),
            categoriaId: parseInt(datosActualizados.categoriaId)
        };

        try {
            const resultado = await this.hacerPeticion(`${API_BASE}/enlaces/${id}`, {
                method: 'PUT',
                body: JSON.stringify(enlaceActualizado)
            });
            this.data.enlaces[indice] = resultado;
            return resultado;
        } catch (error) {
            console.error('Error API update:', error);
            throw error;
        }
    }

    /**
     * Elimina un enlace usando la API
     */
    async eliminarEnlace(id) {
        const indice = this.data.enlaces.findIndex(e => e.id === id);
        if (indice === -1) return false;

        try {
            await this.hacerPeticion(`${API_BASE}/enlaces/${id}`, {
                method: 'DELETE'
            });
            this.data.enlaces.splice(indice, 1);
            return true;
        } catch (error) {
            console.error('Error API delete:', error);
            throw error;
        }
    }

    buscarEnlaces(textoBusqueda) {
        const termino = textoBusqueda.toLowerCase().trim();
        if (!termino) return this.data.enlaces;

        return this.data.enlaces.filter(enlace =>
            enlace.titulo.toLowerCase().includes(termino) ||
            enlace.descripcion.toLowerCase().includes(termino) ||
            enlace.url.toLowerCase().includes(termino)
        );
    }

    obtenerEstadisticas() {
        const enlacesPorCategoria = {};
        this.data.categorias.forEach(cat => {
            enlacesPorCategoria[cat.nombre] = this.data.enlaces.filter(
                e => e.categoriaId === cat.id
            ).length;
        });

        return {
            totalEnlaces: this.data.enlaces.length,
            totalCategorias: this.data.categorias.length,
            enlacesPorCategoria: enlacesPorCategoria
        };
    }

    /**
     * Resetea los datos
     */
    resetearDatos() {
        // En modo server-side, esto debería borrar el archivo JSON o similar, 
        // pero por seguridad solo recargamos
        window.location.reload();
    }
}

// Crear instancia global del DataManager
const dataManager = new DataManager();
