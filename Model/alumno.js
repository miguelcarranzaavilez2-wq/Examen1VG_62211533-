const mongoose = require('mongoose');

const alumnoSchema = new mongoose.Schema({
  numeroCuenta: { type: String, required: true },
  nombre:       { type: String, required: true },
  carrera:      { type: String, required: true },
  seccion:      { type: String, required: true },
}, { versionKey: false });

module.exports = mongoose.model('Alumno', alumnoSchema, 'alumnos');
