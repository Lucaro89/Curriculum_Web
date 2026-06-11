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

// Función para mostrar el dashboard
function mostrarDashboard() {
    loginContainer.classList.add('hidden');
    dashboardContainer.classList.remove('hidden');
    
    // Renderizar el contenido del currículum si la función existe
    if (typeof renderizarContenido === 'function') {
        renderizarContenido();
    }
}

// Función para mostrar el login
function mostrarLogin() {
    dashboardContainer.classList.add('hidden');
    loginContainer.classList.remove('hidden');
    loginForm.reset();
    loginError.textContent = '';
}

// Evento: Cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si hay sesión activa (simulada)
    const sesionActiva = localStorage.getItem('sesionActiva');
    
    if (sesionActiva === 'true') {
        mostrarDashboard();
    } else {
        loginContainer.classList.remove('hidden');
        dashboardContainer.classList.add('hidden');
    }
});

// Evento: Submit del formulario de login
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    // Validar credenciales
    if (email === USER_EMAIL && password === USER_PASSWORD) {
        // Guardar sesión en localStorage (simulación)
        localStorage.setItem('sesionActiva', 'true');
        localStorage.setItem('usuarioEmail', email);
        
        loginError.textContent = '';
        mostrarDashboard();
        console.log('Login exitoso');
    } else {
        loginError.textContent = 'Email o contraseña incorrectos.';
        console.log('Error de login');
    }
});

// Evento: Click en cerrar sesión
logoutBtn.addEventListener('click', function() {
    // Eliminar sesión
    localStorage.removeItem('sesionActiva');
    localStorage.removeItem('usuarioEmail');
    
    mostrarLogin();
    console.log('Sesión cerrada');
});