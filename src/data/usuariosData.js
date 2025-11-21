let usuarios = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Luis' },
  { id: 3, nombre: 'Juan' },
];

function getAll() {
  return usuarios;
}

function add(user) {
  const nuevo = { id: usuarios.length + 1, ...user };
  usuarios.push(nuevo);
  return nuevo;
}

function findById(id) {
  return usuarios.find((u) => u.id === id);
}

function update(id, fields) {
  const usuario = findById(id);
  if (!usuario) return null;
  Object.assign(usuario, fields);
  return usuario;
}

function remove(id) {
  const before = usuarios.length;
  usuarios = usuarios.filter((u) => u.id !== id);
  return usuarios.length < before;
}

module.exports = {
  getAll,
  add,
  findById,
  update,
  remove,
};
