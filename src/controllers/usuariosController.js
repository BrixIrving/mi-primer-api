const usuariosData = require('../data/usuariosData');

function getAll(req, res) {
  res.json(usuariosData.getAll());
}

function create(req, res) {
  const { nombre } = req.body;
  if (!nombre) return res.status(400).json({ error: 'Nombre es requerido' });
  const nuevo = usuariosData.add({ nombre });
  res.status(201).json(nuevo);
}

function update(req, res) {
  const id = parseInt(req.params.id, 10);
  const { nombre } = req.body;
  const updated = usuariosData.update(id, { nombre });
  if (!updated) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json(updated);
}

function remove(req, res) {
  const id = parseInt(req.params.id, 10);
  const removed = usuariosData.remove(id);
  if (!removed) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json({ mensaje: 'Usuario eliminado' });
}

module.exports = {
  getAll,
  create,
  update,
  remove,
};
