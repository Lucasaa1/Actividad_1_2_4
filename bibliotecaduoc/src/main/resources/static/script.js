const LIBROS_URL = '/api/v1/libros';
const PRESTAMOS_URL = '/api/v1/prestamos';

// Elementos
const libroForm = document.getElementById('libro-form');
const statusDisp = document.getElementById('status-display');
const librosBody = document.getElementById('libros-body');
const prestamosBody = document.getElementById('prestamos-body');
const totalLibrosTxt = document.getElementById('total-libros');
const totalPrestamosTxt = document.getElementById('total-prestamos');

let isEditing = false;

// --- FUNCIONES CORE ---

async function cargarTodo() {
    await fetchLibros();
    await fetchPrestamos();
}

// Obtener Libros
async function fetchLibros() {
    try {
        const res = await fetch(LIBROS_URL);
        const data = await res.json();
        renderLibros(data);
    } catch (e) { status('ERR_DB_LIBROS', true); }
}

// Obtener Préstamos
async function fetchPrestamos() {
    try {
        const res = await fetch(PRESTAMOS_URL);
        const data = await res.json();
        renderPrestamos(data);
    } catch (e) { status('ERR_DB_PRESTAMOS', true); }
}

// Guardar Libro
libroForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('libro-id').value;
    const body = {
        id: id ? parseInt(id) : Math.floor(Date.now()/1000),
        isbn: document.getElementById('isbn').value,
        titulo: document.getElementById('titulo').value,
        autor: document.getElementById('autor').value,
        editorial: document.getElementById('editorial').value,
        fechaPublicacion: parseInt(document.getElementById('fechaPublicacion').value)
    };

    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `${LIBROS_URL}/${id}` : LIBROS_URL;

    try {
        await fetch(url, {
            method: method,
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(body)
        });
        status(isEditing ? 'UPDATE_OK' : 'INSERT_OK');
        limpiarForm();
        cargarTodo();
    } catch (e) { status('ERR_SAVE', true); }
});

// Eliminar Libro
async function deleteLibro(id) {
    if(!confirm('¿BORRAR REGISTRO?')) return;
    try {
        await fetch(`${LIBROS_URL}/${id}`, { method: 'DELETE' });
        status('DELETE_OK');
        cargarTodo();
    } catch (e) { status('ERR_DELETE', true); }
}

// --- RENDERS ---

function renderLibros(libros) {
    librosBody.innerHTML = '';
    libros.forEach(l => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${l.id}</td>
            <td>${l.titulo.substring(0,15)}..</td>
            <td>${l.autor.split(' ').pop()}</td>
            <td>
                <button class="action-btn" onclick="editarLibro(${l.id})">[E]</button>
                <button class="action-btn action-btn-del" onclick="deleteLibro(${l.id})">[D]</button>
            </td>
        `;
        librosBody.appendChild(tr);
    });
    totalLibrosTxt.textContent = `> LIBROS: ${libros.length}`;
}

function renderPrestamos(prestamos) {
    prestamosBody.innerHTML = '';
    prestamos.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id_prestamo}</td>
            <td>${p.id_libro}</td>
            <td style="color:white">${p.run_solicitante}</td>
            <td>${p.fecha_solicitud}</td>
            <td>${p.cantidad_dias}D</td>
        `;
        prestamosBody.appendChild(tr);
    });
    totalPrestamosTxt.textContent = `> PRESTAMOS: ${prestamos.length}`;
}

// --- UTILIDADES ---

function editarLibro(id) {
    fetch(`${LIBROS_URL}/${id}`).then(r => r.json()).then(l => {
        document.getElementById('libro-id').value = l.id;
        document.getElementById('isbn').value = l.isbn;
        document.getElementById('titulo').value = l.titulo;
        document.getElementById('autor').value = l.autor;
        document.getElementById('editorial').value = l.editorial;
        document.getElementById('fechaPublicacion').value = l.fechaPublicacion;
        isEditing = true;
        document.getElementById('btn-save').textContent = '[ACTUALIZAR]';
        status(`EDIT_MODE::ID_${id}`);
    });
}

function limpiarForm() {
    libroForm.reset();
    document.getElementById('libro-id').value = '';
    isEditing = false;
    document.getElementById('btn-save').textContent = '[GUARDAR_REGISTRO]';
}

document.getElementById('btn-clear').addEventListener('click', limpiarForm);

function status(msg, err = false) {
    statusDisp.textContent = `> ${msg}`;
    statusDisp.style.color = err ? 'var(--danger-red)' : 'var(--main-green)';
}

// Iniciar
cargarTodo();