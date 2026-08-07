const authService = require('../services/authService');

function sendError(res, error) {
  const statusCode = error?.statusCode || 500;
  res.status(statusCode).json({ error: error.message || 'Unexpected error' });
}

function login(req, res) {
  try {
    const payload = authService.login(req.body?.email, req.body?.password);
    res.status(200).json(payload);
  } catch (error) {
    sendError(res, error);
  }
}

module.exports = {
  login
};
