const tabs = document.querySelectorAll('.tab');
const paneles = document.querySelectorAll('.panel');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('activa'));
        tab.classList.add('activa');
        paneles.forEach(p => p.classList.remove('activo'));
        const id = tab.dataset.panel;
        document.getElementById(id).classList.add('activo');
    });
});
