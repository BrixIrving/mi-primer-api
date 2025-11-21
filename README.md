# Mi primer API (refactor)

Proyecto ejemplo de una API en Express organizada en módulos.

Estructura principal:

- `index.js` - archivo raíz que delega a `src/index.js`.
- `src/index.js` - servidor Express principal.
- `src/routes/usuarios.js` - rutas para la entidad usuarios.
- `src/controllers/usuariosController.js` - lógica de las rutas.
- `src/data/usuariosData.js` - almacenamiento en memoria (ejemplo).
- `src/middleware/validateUser.js` - validación simple de requests.

Ejecutar:

1. Instalar dependencias:

```powershell
npm install
```

2. Ejecutar en desarrollo (requiere `nodemon`):

```powershell
npm run dev
```

3. Ejecutar en producción:

```powershell
npm start
```

Peticiones de ejemplo:

- GET `/` -> mensaje de salud
- GET `/usuarios` -> lista de usuarios
- POST `/usuarios` -> crear usuario (body JSON: `{ "nombre": "María" }`)
- PUT `/usuarios/:id` -> actualizar nombre (body JSON: `{ "nombre": "Nuevo" }`)
- DELETE `/usuarios/:id` -> eliminar usuario
