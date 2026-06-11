// ============================================
// MODULE: UI - Gestión de la interfaz de usuario
// ============================================

class UIManager {
    constructor() {
        this.loginContainer = document.getElementById('login-container');
        this.dashboardContainer = document.getElementById('dashboard-container');
        this.loginForm = document.getElementById('login-form');
        this.loginError = document.getElementById('login-error');
        this.logoutBtn = document.getElementById('logout');
    }

    // Mostrar dashboard
    mostrarDashboard() {
        this.loginContainer.classList.add('hidden');
        this.dashboardContainer.classList.remove('hidden');
    }

    // Mostrar login
    mostrarLogin() {
        this.dashboardContainer.classList.add('hidden');
        this.loginContainer.classList.remove('hidden');
        this.limpiarFormulario();
    }

    // Limpiar formulario
    limpiarFormulario() {
        this.loginForm.reset();
        this.limpiarErrores();
    }

    // Mostrar error
    mostrarError(mensaje) {
        this.loginError.textContent = mensaje;
    }

    // Limpiar errores
    limpiarErrores() {
        this.loginError.textContent = '';
    }

    // Registrar manejador de formulario
    registrarSubmitForm(callback) {
        this.loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            callback(email, password);
        });
    }

    // Registrar manejador de logout
    registrarLogout(callback) {
        this.logoutBtn.addEventListener('click', callback);
    }

    // Habilitar/Deshabilitar botón
    habilitarBotones(enabled = true) {
        document.querySelectorAll('button').forEach(btn => {
            btn.disabled = !enabled;
        });
    }

    // Mostrar notificación
    mostrarNotificacion(mensaje, tipo = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${tipo}`;
        notification.textContent = mensaje;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${tipo === 'success' ? '#27ae60' : tipo === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            border-radius: 4px;
            z-index: 9999;
            animation: slideIn 0.3s ease-in-out;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Exportar instancia única (Singleton)
const uiManager = new UIManager();
