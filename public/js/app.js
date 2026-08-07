// ============================================
// LOGIN Y DASHBOARD - Lógica de autenticación
// ============================================

// Variables de usuario simuladas (email y contraseña)
const USER_EMAIL = "usuario@ejemplo.com";
const USER_PASSWORD = "012345";

// Elementos del DOM
const loginContainer = document.getElementById('login-container');
const dashboardContainer = document.getElementById('dashboard-container');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout');
const statusMessage = document.getElementById('status-message');
const submitButton = loginForm ? loginForm.querySelector('button[type="submit"]') : null;

function mostrarMensaje(texto, tipo = 'info') {
    if (!statusMessage) return;

    statusMessage.textContent = texto;
    statusMessage.className = `status-message ${tipo}`;
}

function setBotonCargando(isLoading) {
    if (!submitButton) return;

    submitButton.disabled = isLoading;
    submitButton.textContent = isLoading ? 'Ingresando...' : 'Iniciar sesión';
}

// Función para mostrar el dashboard
function mostrarDashboard() {
    if (loginContainer) loginContainer.classList.add('hidden');
    if (dashboardContainer) dashboardContainer.classList.remove('hidden');

    // Renderizar el contenido del currículum si la función existe
    if (typeof renderizarContenido === 'function') {
        renderizarContenido();
    }
}

// Función para mostrar el login
function mostrarLogin() {
    if (dashboardContainer) dashboardContainer.classList.add('hidden');
    if (loginContainer) loginContainer.classList.remove('hidden');
    if (loginForm) loginForm.reset();
    if (loginError) loginError.textContent = '';
    mostrarMensaje('Inicia sesión para ver tu currículo.', 'info');
}

// Evento: Cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    const sesionActiva = localStorage.getItem('sesionActiva');

    if (sesionActiva === 'true') {
        mostrarDashboard();
        mostrarMensaje('Sesión recuperada correctamente.', 'success');
    } else {
        if (loginContainer) loginContainer.classList.remove('hidden');
        if (dashboardContainer) dashboardContainer.classList.add('hidden');
        mostrarMensaje('Inicia sesión para ver tu currículo.', 'info');
    }
});

// Evento: Submit del formulario de login
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        setBotonCargando(true);

        // Validar credenciales
        if (email === USER_EMAIL && password === USER_PASSWORD) {
            localStorage.setItem('sesionActiva', 'true');
            localStorage.setItem('usuarioEmail', email);

            if (loginError) loginError.textContent = '';
            mostrarMensaje('Inicio de sesión exitoso. Bienvenido.', 'success');
            mostrarDashboard();
            console.log('Login exitoso');
        } else {
            if (loginError) loginError.textContent = 'Email o contraseña incorrectos.';
            mostrarMensaje('Email o contraseña incorrectos.', 'error');
            console.log('Error de login');
        }

        setTimeout(() => setBotonCargando(false), 400);
    });
}

// Evento: Click en cerrar sesión
if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('sesionActiva');
        localStorage.removeItem('usuarioEmail');

        mostrarLogin();
        mostrarMensaje('Sesión cerrada correctamente.', 'info');
        console.log('Sesión cerrada');
    });
}