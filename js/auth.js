// ============================================
// MODULE: AUTH - Autenticación y sesiones
// ============================================

class AuthManager {
    constructor() {
        this.userEmail = "usuario@ejemplo.com";
        this.userPassword = "012345";
        this.sessionKey = 'sesionActiva';
        this.userKey = 'usuarioEmail';
    }

    // Validar credenciales
    validarCredenciales(email, password) {
        return email === this.userEmail && password === this.userPassword;
    }

    // Iniciar sesión
    iniciarSesion(email, password) {
        if (this.validarCredenciales(email, password)) {
            localStorage.setItem(this.sessionKey, 'true');
            localStorage.setItem(this.userKey, email);
            return true;
        }
        return false;
    }

    // Verificar sesión activa
    verificarSesion() {
        return localStorage.getItem(this.sessionKey) === 'true';
    }

    // Obtener email del usuario
    obtenerUsuario() {
        return localStorage.getItem(this.userKey);
    }

    // Cerrar sesión
    cerrarSesion() {
        localStorage.removeItem(this.sessionKey);
        localStorage.removeItem(this.userKey);
    }

    // Cambiar contraseña (simulado)
    cambiarContrasena(passwordActual, passwordNueva) {
        if (passwordActual === this.userPassword) {
            this.userPassword = passwordNueva;
            return true;
        }
        return false;
    }
}

// Exportar instancia única (Singleton)
const authManager = new AuthManager();
