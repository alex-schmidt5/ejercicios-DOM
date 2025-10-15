let count = 0;
const contador = document.getElementById('contador');
const btnRestar = document.getElementById('restar');
const btnSumar = document.getElementById('sumar');
const btnReset = document.getElementById('reset');

function actualizar() {
    contador.textContent = count;
    btnRestar.disabled = count === 0;
}

btnSumar.addEventListener('click', () => {
    count++;
    actualizar();
});

btnRestar.addEventListener('click', () => {
    if (count > 0) count--;
    actualizar();
});

btnReset.addEventListener('click', () => {
    count = 0;
    actualizar();
});
