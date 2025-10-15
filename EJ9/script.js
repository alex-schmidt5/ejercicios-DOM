const form = document.getElementById('form');
const nombreInput = document.getElementById('nombre');
const edadInput = document.getElementById('edad');
const tablaBody = document.getElementById('tabla-body');
const headers = document.querySelectorAll('th');

let datos = [];
let orden = { nombre: 1, edad: 1 };

form.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = nombreInput.value.trim();
    const edad = parseInt(edadInput.value);
    if (nombre && !isNaN(edad)) {
        datos.push({ nombre, edad });
        renderTabla();
        form.reset();
    }
});

headers.forEach(th => {
    th.addEventListener('click', () => {
        const col = th.dataset.col;
        datos.sort((a, b) => {
            if (a[col] < b[col]) return -1 * orden[col];
            if (a[col] > b[col]) return 1 * orden[col];
            return 0;
        });
        orden[col] *= -1;
        renderTabla();
    });
});

function renderTabla() {
    tablaBody.innerHTML = '';
    datos.forEach(d => {
        const fila = document.createElement('tr');
        fila.innerHTML = `<td>${d.nombre}</td><td>${d.edad}</td>`;
        tablaBody.appendChild(fila);
    });
}
