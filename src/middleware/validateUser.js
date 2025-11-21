module.exports = function validateUser(req, res, next) {
  const { nombre } = req.body || {};
  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    return res.status(400).json({ error: 'Campo "nombre" es requerido y debe ser texto' });
  }
  next();
};
