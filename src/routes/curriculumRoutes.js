const express = require('express');
const curriculumController = require('../controllers/curriculumController');
const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');

// Router es el encargado de definir las rutas del servidor.
const router = express.Router();

// Este middleware permite responder a peticiones OPTIONS, comunes en navegadores y Postman.
router.use((req, res, next) => {
  if (req.method === 'OPTIONS') {
    return curriculumController.handleOptions(req, res);
  }
  next();
});

// Ruta pública para iniciar sesión.
router.post('/api/auth/login', authController.login);

// Ruta pública para comprobar si la API responde.
router.get('/api/health', curriculumController.getHealth);

// A partir de aquí, todas las rutas /api requieren un token válido.
router.use('/api', authenticate);

// Rutas protegidas para manejar el currículo.
router.get('/api/modules/perfil', curriculumController.getProfile);
router.put('/api/modules/perfil', curriculumController.updateProfile);
router.get('/api/modules/:moduleName', curriculumController.listModuleItems);
router.get('/api/modules/:moduleName/:id', curriculumController.getModuleItem);
router.post('/api/modules/:moduleName', curriculumController.createModuleItem);
router.put('/api/modules/:moduleName/:id', curriculumController.updateModuleItem);
router.delete('/api/modules/:moduleName/:id', curriculumController.deleteModuleItem);

module.exports = router;
