const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuariosController');
const validateUser = require('../middleware/validateUser');

router.get('/', controller.getAll);
router.post('/', validateUser, controller.create);
router.put('/:id', validateUser, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
