const curriculumService = require('../services/curriculumService');

// Función reutilizable para responder con errores de forma consistente.
function sendError(res, error) {
  const statusCode = error?.statusCode || 500;
  res.status(statusCode).json({ error: error.message || 'Unexpected error' });
}

// Devuelve el estado básico de la API.
async function getHealth(req, res) {
  try {
    const payload = curriculumService.getHealth();
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Obtiene el perfil del curriculum.
async function getProfile(req, res) {
  try {
    const payload = curriculumService.getProfile();
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Actualiza la información del perfil.
async function updateProfile(req, res) {
  try {
    const payload = curriculumService.updateProfile(req.body || {});
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Lista los elementos de un módulo como educación o experiencia.
async function listModuleItems(req, res) {
  try {
    const payload = curriculumService.listModuleItems(req.params.moduleName);
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Busca un elemento específico dentro de un módulo por su id.
async function getModuleItem(req, res) {
  try {
    const itemId = Number(req.params.id);
    if (!Number.isInteger(itemId)) {
      return res.status(400).json({ error: 'Item id is required' });
    }

    const payload = curriculumService.getModuleItemById(req.params.moduleName, itemId);
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Crea un nuevo elemento dentro de un módulo.
async function createModuleItem(req, res) {
  try {
    const payload = curriculumService.createModuleItem(req.params.moduleName, req.body || {});
    res.status(201).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Actualiza un elemento existente.
async function updateModuleItem(req, res) {
  try {
    const itemId = Number(req.params.id);
    if (!Number.isInteger(itemId)) {
      return res.status(400).json({ error: 'Item id is required' });
    }

    const payload = curriculumService.updateModuleItem(req.params.moduleName, itemId, req.body || {});
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Elimina un elemento existente.
async function deleteModuleItem(req, res) {
  try {
    const itemId = Number(req.params.id);
    if (!Number.isInteger(itemId)) {
      return res.status(400).json({ error: 'Item id is required' });
    }

    const payload = curriculumService.deleteModuleItem(req.params.moduleName, itemId);
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

// Respuesta simple para las peticiones OPTIONS.
function handleOptions(req, res) {
  res.status(200).json({ ok: true });
}

module.exports = {
  getHealth,
  getProfile,
  updateProfile,
  listModuleItems,
  getModuleItem,
  createModuleItem,
  updateModuleItem,
  deleteModuleItem,
  handleOptions
};
