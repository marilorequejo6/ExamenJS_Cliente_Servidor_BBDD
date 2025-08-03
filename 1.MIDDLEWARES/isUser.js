// Aquí definimos el middleware isUser que verifica si el usuario está autenticado

const jwt = require('jsonwebtoken');

function isUser(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.status(401).json({ error: 'Token ausente' });
  try {
    req.user = jwt.verify(token, process.env.secret);
    next();
  } catch (err) {
    res.status(403).json({ error: 'Token inválido o expirado' });
  }
}

module.exports = { isUser };
