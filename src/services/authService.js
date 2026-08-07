const jwt = require('jsonwebtoken');

// Secreto usado para firmar los tokens. En un proyecto real debería venir de variables de entorno.
const DEFAULT_SECRET = 'curriculum-dev-secret';
const JWT_SECRET = process.env.JWT_SECRET || DEFAULT_SECRET;

// Error personalizado para representar fallos de autenticación con un estado HTTP claro.
class AuthServiceError extends Error {
  constructor(message, statusCode = 401) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Valida que las credenciales de login sean correctas.
function authenticateUser(email, password) {
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const normalizedPassword = typeof password === 'string' ? password.trim() : '';

  if (normalizedEmail === 'admin@curriculum.local' && normalizedPassword === 'admin123') {
    return {
      email: normalizedEmail,
      name: 'Administrador',
      role: 'admin'
    };
  }

  throw new AuthServiceError('Invalid credentials');
}

// Crea un token JWT con información del usuario.
function signToken(user) {
  return jwt.sign(
    {
      sub: user.email,
      role: user.role,
      name: user.name
    },
    JWT_SECRET,
    { expiresIn: '2h' }
  );
}

// Genera un token si las credenciales son correctas.
function login(email, password) {
  const user = authenticateUser(email, password);
  const token = signToken(user);

  return {
    token,
    user: {
      email: user.email,
      name: user.name,
      role: user.role
    }
  };
}

// Verifica que un token sea válido y lo decodifica.
function verifyToken(token) {
  if (!token) {
    throw new AuthServiceError('Authentication token is required');
  }

  return jwt.verify(token, JWT_SECRET);
}

module.exports = {
  login,
  verifyToken,
  AuthServiceError,
  JWT_SECRET
};
