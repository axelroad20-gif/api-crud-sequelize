const express = require('express');
const app = express();
require('dotenv').config();

const sequelize = require('./src/config/database');
const estudianteRoutes = require('./src/routes/estudiante.routes');
const errorHandler = require('./src/middlewares/errorHandler');

app.use(express.json());

app.use('/api/estudiantes', estudianteRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

sequelize.sync({ force: false }).then(() => {
  console.log('Base de datos sincronizada');
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Error al conectar con la base de datos:', err);
});