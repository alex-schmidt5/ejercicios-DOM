const input = document.getElementById('tareaInput');
const boton = document.getElementById('agregar');
const lista = document.getElementById('lista');

boton.addEventListener('click', () => {
    const tarea = input.value.trim();
    if (tarea === '') return;

    const li = document.createElement('li');
    li.textContent = tarea;

    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.classList.add('eliminar');
    btnEliminar.addEventListener('click', () => li.remove());

    li.appendChild(btnEliminar);
    lista.appendChild(li);

    input.value = '';
});
