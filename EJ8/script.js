const form = document.getElementById('form');
const nombre = document.getElementById('nombre');
const email = document.getElementById('email');
const mensaje = document.getElementById('mensaje');

function validarNombre() {
    const error = nombre.nextElementSibling;
    if (nombre.value.trim().length < 3) {
        error.textContent = 'El nombre debe tener al menos 3 caracteres';
        nombre.className = 'incorrecto';
        return false;
    } else {
        error.textContent = '';
        nombre.className = 'correcto';
        return true;
    }
}

function validarEmail() {
    const error = email.nextElementSibling;
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email.value.trim())) {
        error.textContent = 'El email no es válido';
        email.className = 'incorrecto';
        return false;
    } else {
        error.textContent = '';
        email.className = 'correcto';
        return true;
    }
}

nombre.addEventListener('input', validarNombre);
email.addEventListener('input', validarEmail);

form.addEventListener('submit', e => {
    e.preventDefault();
    const validoNombre = validarNombre();
    const validoEmail = validarEmail();
    if (validoNombre && validoEmail) {
        mensaje.textContent = 'Formulario enviado correctamente';
        mensaje.style.color = 'green';
        form.reset();
        nombre.className = '';
        email.className = '';
    } else {
        mensaje.textContent = 'Hay errores en el formulario';
        mensaje.style.color = 'red';
    }
});
