require('./database');

const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const alumnosRouter = require('./Router/alumnos');
app.use('/api', alumnosRouter);


app.get('/', (req, res) => {
  res.send('API Asistencia OK');
});

app.listen(3000, () => {
  console.log('Server is up! http://localhost:3000');
});
