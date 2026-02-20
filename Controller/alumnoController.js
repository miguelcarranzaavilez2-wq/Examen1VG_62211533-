const Alumno = require('../Model/alumno');

async function create(req, res) {
  try {
    const alumno = new Alumno({
      numeroCuenta: req.body.numeroCuenta || '00000000',
      nombre:       req.body.nombre       || 'Alumno Sin Nombre',
      carrera:      req.body.carrera      || 'Carrera No Definida',
      seccion:      req.body.seccion      || 'Seccion 00'
    });

    const guardado = await alumno.save();
    return res.status(201).json(guardado);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function getAll(req, res) {
  try {
    const alumnos = await Alumno.find({});
    return res.json(alumnos);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function remove(req, res) {
  try {
    const eliminado = await Alumno.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Alumno no encontrado' });
    return res.json({ message: 'Alumno eliminado', eliminado });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function update(req, res) {
  try {

    const data = {
      numeroCuenta: req.body.numeroCuenta || '00000000',
      nombre:       req.body.nombre       || 'Alumno Sin Nombre',
      carrera:      req.body.carrera      || 'Carrera No Definida',
      seccion:      req.body.seccion      || 'Seccion 00'
    };

    const actualizado = await Alumno.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true } 
    );

    if (!actualizado) return res.status(404).json({ message: 'Alumno no encontrado' });
    return res.json(actualizado);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = { create, getAll, remove, update };
