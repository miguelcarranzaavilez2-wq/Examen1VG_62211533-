const mongoose = require('mongoose');

const url = 'mongodb://127.0.0.1:27017/AsistenciaDB';

mongoose.connect(url)
  .then(() => console.log('Conectado a MongoDB - AsistenciaDB'))
  .catch((err) => console.log('Error MongoDB:', err.message));

module.exports = mongoose;
