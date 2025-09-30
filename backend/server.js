import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import cors from 'cors';
import bodyParser from 'body-parser';
import formRoutes from './routes/formRoutes.js';  // Asegúrate de que las rutas estén configuradas

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Conexión a MongoDB
mongoose.connect('mongodb://localhost/formularioDB', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB conectado'))
  .catch((err) => console.log(err));

// Rutas del formulario (si ya las tienes configuradas)
app.use('/api/form', formRoutes);

// Usar import.meta.url para obtener el directorio actual
const __dirname = path.dirname(new URL(import.meta.url).pathname);

// Depuración: Imprimir __dirname para verificar cómo se resuelve la ruta
console.log("__dirname:", __dirname);

// Cambia la ruta de `client/dist/index.html` para evitar la doble C
const distPath = path.join(__dirname, 'client', 'dist'); // Usar 'path.join()' para asegurar que no se repita 'C:'

// Imprimir la ruta distPath para depuración
console.log("Ruta de distPath:", distPath);

// Servir los archivos estáticos de Vue desde la carpeta `dist`
app.use(express.static(distPath));

// Ruta comodín para manejar todas las solicitudes GET no resueltas (redirigir al index.html)
app.get('*', (req, res) => {
  // Asegurarnos de que la ruta sea correcta y absoluta para evitar el error
  const indexPath = path.resolve(distPath, 'index.html');
  console.log("Ruta absoluta de index.html:", indexPath);
  res.sendFile(indexPath);  // Usamos path.resolve() para obtener la ruta correcta
});

// Arrancar el servidor en el puerto configurado
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});





