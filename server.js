/**
 * =============================================
 * 📖 Directorio de Enlaces - Servidor Node.js
 * =============================================
 * 
 * Servidor HTTP simple que proporciona:
 * - Servicio de archivos estáticos (HTML, CSS, JS)
 * - API REST para operaciones CRUD con el archivo JSON
 * 
 * Ejecutar con: node server.js
 * Acceder en: http://localhost:3000
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

// Configuración
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'enlaces.json');

// Tipos MIME para archivos estáticos
const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

/**
 * Lee los datos del archivo JSON
 */
function leerDatos() {
    try {
        const contenido = fs.readFileSync(DATA_FILE, 'utf-8');
        return JSON.parse(contenido);
    } catch (error) {
        console.error('Error al leer datos:', error);
        // Retornar estructura vacía si hay error
        return { categorias: [], enlaces: [] };
    }
}

/**
 * Guarda los datos en el archivo JSON
 */
function guardarDatos(datos) {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(datos, null, 2), 'utf-8');
        return true;
    } catch (error) {
        console.error('Error al guardar datos:', error);
        return false;
    }
}

/**
 * Genera un nuevo ID para enlaces
 */
function generarNuevoId(enlaces) {
    if (enlaces.length === 0) return 1;
    return Math.max(...enlaces.map(e => e.id)) + 1;
}

/**
 * Parsea el body de una petición POST/PUT
 */
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                reject(error);
            }
        });
        req.on('error', reject);
    });
}

/**
 * Envía una respuesta JSON
 */
function enviarJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*'
    });
    res.end(JSON.stringify(data));
}

/**
 * Sirve archivos estáticos
 */
function servirArchivoEstatico(req, res) {
    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404);
                res.end('Archivo no encontrado');
            } else {
                res.writeHead(500);
                res.end('Error del servidor');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
}

/**
 * Manejador principal de peticiones
 */
async function manejarPeticion(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const method = req.method;

    console.log(`${method} ${pathname}`);

    // Manejar CORS preflight
    if (method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        res.end();
        return;
    }

    // ==========================================
    // API REST - /api/...
    // ==========================================

    // GET /api/datos - Obtener todos los datos
    if (pathname === '/api/datos' && method === 'GET') {
        const datos = leerDatos();
        enviarJSON(res, 200, datos);
        return;
    }

    // GET /api/categorias - Obtener categorías
    if (pathname === '/api/categorias' && method === 'GET') {
        const datos = leerDatos();
        enviarJSON(res, 200, datos.categorias);
        return;
    }

    // GET /api/enlaces - Obtener todos los enlaces
    if (pathname === '/api/enlaces' && method === 'GET') {
        const datos = leerDatos();
        enviarJSON(res, 200, datos.enlaces);
        return;
    }

    // GET /api/enlaces/:id - Obtener un enlace por ID
    const matchGetEnlace = pathname.match(/^\/api\/enlaces\/(\d+)$/);
    if (matchGetEnlace && method === 'GET') {
        const id = parseInt(matchGetEnlace[1]);
        const datos = leerDatos();
        const enlace = datos.enlaces.find(e => e.id === id);
        
        if (enlace) {
            enviarJSON(res, 200, enlace);
        } else {
            enviarJSON(res, 404, { error: 'Enlace no encontrado' });
        }
        return;
    }

    // POST /api/enlaces - Crear nuevo enlace
    if (pathname === '/api/enlaces' && method === 'POST') {
        try {
            const body = await parseBody(req);
            const datos = leerDatos();
            
            const nuevoEnlace = {
                id: generarNuevoId(datos.enlaces),
                titulo: body.titulo?.trim() || '',
                url: body.url?.trim() || '',
                descripcion: body.descripcion?.trim() || '',
                categoriaId: parseInt(body.categoriaId) || 1,
                fechaCreacion: new Date().toISOString()
            };
            
            datos.enlaces.push(nuevoEnlace);
            
            if (guardarDatos(datos)) {
                console.log('✅ Enlace creado:', nuevoEnlace.titulo);
                enviarJSON(res, 201, nuevoEnlace);
            } else {
                enviarJSON(res, 500, { error: 'Error al guardar el enlace' });
            }
        } catch (error) {
            console.error('Error en POST /api/enlaces:', error);
            enviarJSON(res, 400, { error: 'Datos inválidos' });
        }
        return;
    }

    // PUT /api/enlaces/:id - Actualizar enlace
    const matchPutEnlace = pathname.match(/^\/api\/enlaces\/(\d+)$/);
    if (matchPutEnlace && method === 'PUT') {
        try {
            const id = parseInt(matchPutEnlace[1]);
            const body = await parseBody(req);
            const datos = leerDatos();
            
            const indice = datos.enlaces.findIndex(e => e.id === id);
            
            if (indice === -1) {
                enviarJSON(res, 404, { error: 'Enlace no encontrado' });
                return;
            }
            
            const enlaceActualizado = {
                ...datos.enlaces[indice],
                titulo: body.titulo?.trim() || datos.enlaces[indice].titulo,
                url: body.url?.trim() || datos.enlaces[indice].url,
                descripcion: body.descripcion?.trim() || datos.enlaces[indice].descripcion,
                categoriaId: parseInt(body.categoriaId) || datos.enlaces[indice].categoriaId
            };
            
            datos.enlaces[indice] = enlaceActualizado;
            
            if (guardarDatos(datos)) {
                console.log('✅ Enlace actualizado:', enlaceActualizado.titulo);
                enviarJSON(res, 200, enlaceActualizado);
            } else {
                enviarJSON(res, 500, { error: 'Error al actualizar el enlace' });
            }
        } catch (error) {
            console.error('Error en PUT /api/enlaces:', error);
            enviarJSON(res, 400, { error: 'Datos inválidos' });
        }
        return;
    }

    // DELETE /api/enlaces/:id - Eliminar enlace
    const matchDeleteEnlace = pathname.match(/^\/api\/enlaces\/(\d+)$/);
    if (matchDeleteEnlace && method === 'DELETE') {
        const id = parseInt(matchDeleteEnlace[1]);
        const datos = leerDatos();
        
        const indice = datos.enlaces.findIndex(e => e.id === id);
        
        if (indice === -1) {
            enviarJSON(res, 404, { error: 'Enlace no encontrado' });
            return;
        }
        
        const enlaceEliminado = datos.enlaces.splice(indice, 1)[0];
        
        if (guardarDatos(datos)) {
            console.log('✅ Enlace eliminado:', enlaceEliminado.titulo);
            enviarJSON(res, 200, { message: 'Enlace eliminado', enlace: enlaceEliminado });
        } else {
            enviarJSON(res, 500, { error: 'Error al eliminar el enlace' });
        }
        return;
    }

    // ==========================================
    // Archivos estáticos
    // ==========================================
    servirArchivoEstatico(req, res);
}

// Crear y arrancar el servidor
const server = http.createServer(manejarPeticion);

server.listen(PORT, () => {
    console.log('');
    console.log('=============================================');
    console.log('📖 Directorio de Enlaces - Servidor iniciado');
    console.log('=============================================');
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`📁 Archivo de datos: ${DATA_FILE}`);
    console.log('');
    console.log('API Endpoints disponibles:');
    console.log('  GET    /api/datos      - Obtener todos los datos');
    console.log('  GET    /api/categorias - Obtener categorías');
    console.log('  GET    /api/enlaces    - Obtener todos los enlaces');
    console.log('  GET    /api/enlaces/:id - Obtener un enlace');
    console.log('  POST   /api/enlaces    - Crear nuevo enlace');
    console.log('  PUT    /api/enlaces/:id - Actualizar enlace');
    console.log('  DELETE /api/enlaces/:id - Eliminar enlace');
    console.log('');
    console.log('Presiona Ctrl+C para detener el servidor');
    console.log('=============================================');
});
