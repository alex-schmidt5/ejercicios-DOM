const datos = [
    { pregunta: '¿Qué es el DOM?', respuesta: 'El DOM es la representación del documento HTML en forma de árbol.' },
    { pregunta: '¿Qué es un evento?', respuesta: 'Un evento es una acción que ocurre en la página, como un clic o una tecla presionada.' },
    { pregunta: '¿Qué hace addEventListener?', respuesta: 'Permite ejecutar código cuando ocurre un evento específico.' }
];

const contenedor = document.getElementById('acordeon');

datos.forEach(item => {
    const divItem = document.createElement('div');
    divItem.className = 'item';

    const titulo = document.createElement('div');
    titulo.className = 'titulo';
    titulo.textContent = item.pregunta;

    const contenido = document.createElement('div');
    contenido.className = 'contenido';
    contenido.textContent = item.respuesta;

    titulo.addEventListener('click', () => {
        contenido.classList.toggle('activo');
    });

    divItem.appendChild(titulo);
    divItem.appendChild(contenido);
    contenedor.appendChild(divItem);
});
