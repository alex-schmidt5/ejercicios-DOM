const form = document.getElementById('form');
const input = document.getElementById('tarea');
const columnas = document.querySelectorAll('.lista');
let tareas = JSON.parse(localStorage.getItem('kanban')) || {
    pendiente: [],
    progreso: [],
    hecho: []
};

form.addEventListener('submit', e => {
    e.preventDefault();
    const texto = input.value.trim();
    if (texto) {
        tareas.pendiente.push(texto);
        input.value = '';
        guardarYRender();
    }
});

function crearTarea(texto, columna) {
    const div = document.createElement('div');
    div.textContent = texto;
    div.className = 'tarea';
    div.draggable = true;
    div.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text', JSON.stringify({ texto, columna }));
    });
    return div;
}

columnas.forEach(col => {
    col.addEventListener('dragover', e => e.preventDefault());
    col.addEventListener('drop', e => {
        e.preventDefault();
        const data = JSON.parse(e.dataTransfer.getData('text'));
        tareas[data.columna] = tareas[data.columna].filter(t => t !== data.texto);
        const nuevaCol = col.id;
        tareas[nuevaCol].push(data.texto);
        guardarYRender();
    });
});

function guardarYRender() {
    localStorage.setItem('kanban', JSON.stringify(tareas));
    render();
}

function render() {
    columnas.forEach(col => col.innerHTML = '');
    for (let col in tareas) {
        tareas[col].forEach(t => {
            columnas.forEach(c => {
                if (c.id === col) c.appendChild(crearTarea(t, col));
            });
        });
    }
}

render();
