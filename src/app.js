import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToDatabase } from '../config/database.js';
import claimsRouter from './routes/claims.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectToDatabase().then(() => {
  app.use('/api/claims', claimsRouter);

  app.get('/api/health', (req, res) => {
    res.json({ message: 'API funcionando correctamente' });
  });

  app.use((req, res, next) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
  });

  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
  });
}).catch(error => {
  console.error('Error al conectar con la base de datos:', error);
  process.exit(1);
});
