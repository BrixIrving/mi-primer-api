const express = require('express');
const usuariosRouter = require('./routes/usuarios');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// ruta principal
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor Web Funcionando' });
});

// montar el router de usuarios
app.use('/usuarios', usuariosRouter);

// iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor Corriendo en http://localhost:${PORT}`);
});

module.exports = app;
