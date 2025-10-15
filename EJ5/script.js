const modal = document.getElementById('modal');
const btnAbrir = document.getElementById('abrir');
const btnCerrar = document.getElementById('cerrar');

btnAbrir.addEventListener('click', () => {
    modal.classList.add('show');
});

btnCerrar.addEventListener('click', () => {
    modal.classList.remove('show');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('show');
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') modal.classList.remove('show');
});
