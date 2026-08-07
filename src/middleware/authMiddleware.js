const authService = require('../services/authService');

// Middleware que protege las rutas. Se ejecuta antes de llegar al controlador.
function authenticate(req, res, next) {
  // Lee el encabezado Authorization que viene en la petición.
  const authHeader = req.headers.authorization || req.headers.Authorization;
  // Extrae el token si el formato es 'Bearer <token>'.
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication token is required' });
  }

  try {
    // Verifica que el token sea real y no haya expirado.
    const decoded = authService.verifyToken(token);
    // Guarda los datos del usuario decodificados para usarlos después.
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: error.message || 'Invalid token' });
  }
}

module.exports = {
  authenticate
};
