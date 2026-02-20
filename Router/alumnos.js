const express = require('express');
const router = express.Router();

const alumnoController = require('../Controller/alumnoController');

router.post('/alumnos', alumnoController.create);
router.get('/alumnos', alumnoController.getAll);

router.delete('/alumnos/:id', alumnoController.remove);
router.put('/alumnos/:id', alumnoController.update);

module.exports = router;
