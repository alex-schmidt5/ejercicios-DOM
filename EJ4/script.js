const inputBuscar = document.getElementById('buscar');
const lista = document.getElementById('lista');
const items = lista.getElementsByTagName('li');

inputBuscar.addEventListener('input', () => {
    const filtro = inputBuscar.value.toLowerCase();
    for (let item of items) {
        if (item.textContent.toLowerCase().includes(filtro)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    }
});
