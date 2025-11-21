const express = require('express');
const router = express.Router() ;

let usuarios=[
    {id:1, nombre: 'Ana'},
    {id:2, nombre: 'Luis'},
    {id:3, nombre: 'Juan'}
];

// metodo GET
router.get('/', (req,res)=> res.json(usuarios));

// metodo POST
router.post('/', (req, res) => {
    const nuevo = { id: usuarios.length + 1, ...req.body };
    usuarios.push(nuevo);
    res.status(201).json(nuevo);
});

// metodo PUT
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find((u) => u.id === id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    usuario.nombre = req.body.nombre;
    res.json(usuario);
});

// metodo DELETE
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    usuarios = usuarios.filter((u) => u.id !== id);
    res.json({ mensaje: 'Usuario eliminado' });
});

module.exports = router;