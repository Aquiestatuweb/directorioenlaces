/**
 * =============================================
 * 📖 Directorio de Enlaces - Aplicación Principal
 * =============================================
 * 
 * Este módulo controla la interfaz de usuario:
 * - Renderizado de componentes
 * - Gestión de eventos
 * - Interacción con el usuario
 * - Comunicación con el módulo de datos
 */

// ==========================================
// ELEMENTOS DEL DOM
// ==========================================
const elementos = {
    // Contenedores principales
    enlacesContainer: document.getElementById('enlaces-container'),
    filtrosCategorias: document.getElementById('filtros-categorias'),
    estadoVacio: document.getElementById('estado-vacio'),
    loading: document.getElementById('loading'),
    
    // Botones de agregar
    btnAgregar: document.getElementById('btn-agregar'),
    btnAgregarVacio: document.getElementById('btn-agregar-vacio'),
    
    // Modal de formulario
    modal: document.getElementById('modal'),
    modalOverlay: document.getElementById('modal-overlay'),
    modalTitulo: document.getElementById('modal-titulo'),
    formEnlace: document.getElementById('form-enlace'),
    btnCerrarModal: document.getElementById('btn-cerrar-modal'),
    btnCancelar: document.getElementById('btn-cancelar'),
    
    // Campos del formulario
    enlaceId: document.getElementById('enlace-id'),
    inputTitulo: document.getElementById('titulo'),
    inputUrl: document.getElementById('url'),
    inputDescripcion: document.getElementById('descripcion'),
    selectCategoria: document.getElementById('categoria'),
    
    // Modal de confirmación
    modalConfirmar: document.getElementById('modal-confirmar'),
    modalConfirmarOverlay: document.getElementById('modal-confirmar-overlay'),
    btnCancelarEliminar: document.getElementById('btn-cancelar-eliminar'),
    btnConfirmarEliminar: document.getElementById('btn-confirmar-eliminar'),
    
    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
};

// ==========================================
// ESTADO DE LA APLICACIÓN
// ==========================================
const estado = {
    filtroActual: null, // null = todas las categorías
    enlaceAEliminar: null, // ID del enlace pendiente de eliminar
    modoEdicion: false // true si estamos editando, false si es nuevo
};

// ==========================================
// INICIALIZACIÓN
// ==========================================

/**
 * Inicializa la aplicación cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Iniciando Directorio de Enlaces...');
    
    inicializarApp();
});

/**
 * Función principal de inicialización
 */
async function inicializarApp() {
    // Configurar eventos
    configurarEventos();
    
    // Esperar a que los datos se carguen desde la API
    await dataManager.inicializar();
    
    // Cargar categorías en el filtro y formulario
    renderizarFiltros();
    cargarCategoriasEnFormulario();
    
    // Mostrar los enlaces
    renderizarEnlaces();
    
    console.log('✅ Aplicación inicializada correctamente');
}

// ==========================================
// CONFIGURACIÓN DE EVENTOS
// ==========================================

/**
 * Configura todos los event listeners
 */
function configurarEventos() {
    // Botones de agregar
    elementos.btnAgregar.addEventListener('click', abrirModalNuevo);
    elementos.btnAgregarVacio.addEventListener('click', abrirModalNuevo);
    
    // Modal de formulario
    elementos.btnCerrarModal.addEventListener('click', cerrarModal);
    elementos.btnCancelar.addEventListener('click', cerrarModal);
    elementos.modalOverlay.addEventListener('click', cerrarModal);
    elementos.formEnlace.addEventListener('submit', manejarSubmitFormulario);
    
    // Modal de confirmación
    elementos.btnCancelarEliminar.addEventListener('click', cerrarModalConfirmar);
    elementos.btnConfirmarEliminar.addEventListener('click', confirmarEliminacion);
    elementos.modalConfirmarOverlay.addEventListener('click', cerrarModalConfirmar);
    
    // Cerrar modales con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            cerrarModal();
            cerrarModalConfirmar();
        }
    });
}

// ==========================================
// RENDERIZADO DE FILTROS
// ==========================================

/**
 * Renderiza los botones de filtro por categoría
 */
function renderizarFiltros() {
    const categorias = dataManager.obtenerCategorias();
    
    let html = `
        <button class="filtro-btn active" data-categoria="">
            📋 Todas
        </button>
    `;
    
    categorias.forEach(categoria => {
        html += `
            <button class="filtro-btn" data-categoria="${categoria.id}">
                ${categoria.icono} ${categoria.nombre}
            </button>
        `;
    });
    
    elementos.filtrosCategorias.innerHTML = html;
    
    // Agregar eventos a los botones de filtro
    const botonesFiltro = elementos.filtrosCategorias.querySelectorAll('.filtro-btn');
    botonesFiltro.forEach(btn => {
        btn.addEventListener('click', () => {
            const categoriaId = btn.dataset.categoria;
            aplicarFiltro(categoriaId ? parseInt(categoriaId) : null);
            
            // Actualizar clase active
            botonesFiltro.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

/**
 * Aplica un filtro por categoría
 * @param {number|null} categoriaId - ID de categoría o null para todas
 */
function aplicarFiltro(categoriaId) {
    estado.filtroActual = categoriaId;
    renderizarEnlaces();
}

// ==========================================
// RENDERIZADO DE ENLACES
// ==========================================

/**
 * Renderiza los enlaces en la página
 */
function renderizarEnlaces() {
    // Ocultar loading
    elementos.loading.classList.add('hidden');
    
    // Obtener enlaces agrupados
    const enlacesAgrupados = dataManager.obtenerEnlacesAgrupados(estado.filtroActual);
    
    // Verificar si hay enlaces
    if (enlacesAgrupados.length === 0) {
        elementos.enlacesContainer.innerHTML = '';
        elementos.estadoVacio.classList.remove('hidden');
        return;
    }
    
    elementos.estadoVacio.classList.add('hidden');
    
    // Generar HTML
    let html = '';
    
    enlacesAgrupados.forEach(grupo => {
        html += `
            <article class="categoria-grupo">
                <header class="categoria-header">
                    <span class="categoria-icono">${grupo.categoria.icono}</span>
                    <h2 class="categoria-nombre">${grupo.categoria.nombre}</h2>
                    <span class="categoria-contador">${grupo.enlaces.length} enlace${grupo.enlaces.length !== 1 ? 's' : ''}</span>
                </header>
                <ul class="enlaces-lista">
                    ${grupo.enlaces.map(enlace => renderizarEnlaceCard(enlace)).join('')}
                </ul>
            </article>
        `;
    });
    
    elementos.enlacesContainer.innerHTML = html;
    
    // Agregar eventos a los botones de cada enlace
    configurarEventosEnlaces();
}

/**
 * Renderiza una tarjeta de enlace individual
 * @param {Object} enlace - Datos del enlace
 * @returns {string} HTML de la tarjeta
 */
function renderizarEnlaceCard(enlace) {
    return `
        <li class="enlace-card" data-id="${enlace.id}">
            <div class="enlace-info">
                <a href="${enlace.url}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="enlace-titulo">
                    ${escapeHtml(enlace.titulo)}
                </a>
                <p class="enlace-descripcion">${escapeHtml(enlace.descripcion)}</p>
                <span class="enlace-url">🔗 ${escapeHtml(enlace.url)}</span>
            </div>
            <div class="enlace-acciones">
                <button class="btn btn-sm btn-icon btn-editar" 
                        data-id="${enlace.id}" 
                        title="Editar enlace"
                        aria-label="Editar enlace">
                    ✏️
                </button>
                <button class="btn btn-sm btn-icon btn-eliminar" 
                        data-id="${enlace.id}" 
                        title="Eliminar enlace"
                        aria-label="Eliminar enlace">
                    🗑️
                </button>
            </div>
        </li>
    `;
}

/**
 * Configura los eventos de editar y eliminar para cada enlace
 */
function configurarEventosEnlaces() {
    // Botones de editar
    const botonesEditar = document.querySelectorAll('.btn-editar');
    botonesEditar.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            abrirModalEditar(id);
        });
    });
    
    // Botones de eliminar
    const botonesEliminar = document.querySelectorAll('.btn-eliminar');
    botonesEliminar.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            abrirModalConfirmar(id);
        });
    });
}

// ==========================================
// MODAL DE FORMULARIO
// ==========================================

/**
 * Abre el modal para crear un nuevo enlace
 */
function abrirModalNuevo() {
    estado.modoEdicion = false;
    elementos.modalTitulo.textContent = '➕ Agregar Nuevo Enlace';
    elementos.enlaceId.value = '';
    elementos.formEnlace.reset();
    abrirModal();
}

/**
 * Abre el modal para editar un enlace existente
 * @param {number} id - ID del enlace a editar
 */
function abrirModalEditar(id) {
    const enlace = dataManager.obtenerEnlacePorId(id);
    
    if (!enlace) {
        mostrarToast('Error: Enlace no encontrado', 'error');
        return;
    }
    
    estado.modoEdicion = true;
    elementos.modalTitulo.textContent = '✏️ Editar Enlace';
    
    // Rellenar formulario con los datos actuales
    elementos.enlaceId.value = enlace.id;
    elementos.inputTitulo.value = enlace.titulo;
    elementos.inputUrl.value = enlace.url;
    elementos.inputDescripcion.value = enlace.descripcion;
    elementos.selectCategoria.value = enlace.categoriaId;
    
    abrirModal();
}

/**
 * Abre el modal de formulario
 */
function abrirModal() {
    elementos.modal.classList.remove('hidden');
    elementos.inputTitulo.focus();
    document.body.style.overflow = 'hidden';
}

/**
 * Cierra el modal de formulario
 */
function cerrarModal() {
    elementos.modal.classList.add('hidden');
    elementos.formEnlace.reset();
    elementos.enlaceId.value = '';
    document.body.style.overflow = '';
}

/**
 * Carga las categorías en el select del formulario
 */
function cargarCategoriasEnFormulario() {
    const categorias = dataManager.obtenerCategorias();
    
    let html = '<option value="">Selecciona una categoría...</option>';
    
    categorias.forEach(categoria => {
        html += `
            <option value="${categoria.id}">
                ${categoria.icono} ${categoria.nombre}
            </option>
        `;
    });
    
    elementos.selectCategoria.innerHTML = html;
}

/**
 * Maneja el envío del formulario
 * @param {Event} e - Evento submit
 */
async function manejarSubmitFormulario(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const datosEnlace = {
        titulo: elementos.inputTitulo.value,
        url: elementos.inputUrl.value,
        descripcion: elementos.inputDescripcion.value,
        categoriaId: elementos.selectCategoria.value
    };
    
    // Validar
    if (!validarFormulario(datosEnlace)) {
        return;
    }
    
    try {
        if (estado.modoEdicion) {
            // Actualizar enlace existente
            const id = parseInt(elementos.enlaceId.value);
            const resultado = await dataManager.actualizarEnlace(id, datosEnlace);
            
            if (resultado) {
                mostrarToast('✅ Enlace actualizado correctamente', 'success');
                cerrarModal();
                renderizarEnlaces();
            } else {
                mostrarToast('❌ Error al actualizar el enlace', 'error');
            }
        } else {
            // Crear nuevo enlace
            await dataManager.crearEnlace(datosEnlace);
            mostrarToast('✅ Enlace agregado correctamente', 'success');
            cerrarModal();
            renderizarEnlaces();
        }
    } catch (error) {
        console.error('Error al guardar:', error);
        mostrarToast('❌ Error al guardar el enlace', 'error');
    }
}

/**
 * Valida los datos del formulario
 * @param {Object} datos - Datos a validar
 * @returns {boolean} true si es válido
 */
function validarFormulario(datos) {
    if (!datos.titulo.trim()) {
        mostrarToast('⚠️ El título es obligatorio', 'error');
        elementos.inputTitulo.focus();
        return false;
    }
    
    if (!datos.url.trim()) {
        mostrarToast('⚠️ La URL es obligatoria', 'error');
        elementos.inputUrl.focus();
        return false;
    }
    
    // Validar formato de URL
    if (!datos.url.match(/^https?:\/\/.+/)) {
        mostrarToast('⚠️ La URL debe comenzar con http:// o https://', 'error');
        elementos.inputUrl.focus();
        return false;
    }
    
    if (!datos.descripcion.trim()) {
        mostrarToast('⚠️ La descripción es obligatoria', 'error');
        elementos.inputDescripcion.focus();
        return false;
    }
    
    if (!datos.categoriaId) {
        mostrarToast('⚠️ Debes seleccionar una categoría', 'error');
        elementos.selectCategoria.focus();
        return false;
    }
    
    return true;
}

// ==========================================
// MODAL DE CONFIRMACIÓN DE ELIMINACIÓN
// ==========================================

/**
 * Abre el modal de confirmación de eliminación
 * @param {number} id - ID del enlace a eliminar
 */
function abrirModalConfirmar(id) {
    estado.enlaceAEliminar = id;
    elementos.modalConfirmar.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Cierra el modal de confirmación
 */
function cerrarModalConfirmar() {
    elementos.modalConfirmar.classList.add('hidden');
    estado.enlaceAEliminar = null;
    document.body.style.overflow = '';
}

/**
 * Confirma y ejecuta la eliminación del enlace
 */
async function confirmarEliminacion() {
    if (estado.enlaceAEliminar === null) return;
    
    try {
        await dataManager.eliminarEnlace(estado.enlaceAEliminar);
        mostrarToast('✅ Enlace eliminado correctamente', 'success');
        renderizarEnlaces();
    } catch (error) {
        console.error('Error al eliminar:', error);
        mostrarToast('❌ Error al eliminar el enlace', 'error');
    }
    
    cerrarModalConfirmar();
}

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================

/**
 * Muestra una notificación toast
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - Tipo de toast: 'success', 'error', ''
 */
function mostrarToast(mensaje, tipo = '') {
    elementos.toastMessage.textContent = mensaje;
    elementos.toast.className = 'toast';
    
    if (tipo) {
        elementos.toast.classList.add(tipo);
    }
    
    elementos.toast.classList.remove('hidden');
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        elementos.toast.classList.add('hidden');
    }, 3000);
}

// ==========================================
// UTILIDADES
// ==========================================

/**
 * Escapa caracteres HTML para prevenir XSS
 * @param {string} text - Texto a escapar
 * @returns {string} Texto escapado
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Formatea una fecha ISO a formato legible
 * @param {string} fechaISO - Fecha en formato ISO
 * @returns {string} Fecha formateada
 */
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// ==========================================
// FUNCIONES DE DESARROLLO/DEBUG
// ==========================================

/**
 * Resetea los datos a los valores originales (para desarrollo)
 */
function resetearDatos() {
    if (confirm('¿Estás seguro de que quieres resetear todos los datos?')) {
        dataManager.resetearDatos();
        renderizarEnlaces();
        mostrarToast('✅ Datos reseteados correctamente', 'success');
    }
}

/**
 * Muestra estadísticas en la consola
 */
function mostrarEstadisticas() {
    const stats = dataManager.obtenerEstadisticas();
    console.table(stats);
    console.log('📊 Estadísticas:', stats);
}

// Exponer funciones de desarrollo en consola
window.dev = {
    resetearDatos,
    mostrarEstadisticas,
    dataManager
};

console.log('💡 Tip: Usa window.dev en la consola para funciones de desarrollo');
