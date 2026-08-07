const http = require('http');
const express = require('express');
const curriculumRoutes = require('./src/routes/curriculumRoutes');

// Creamos la aplicación Express, que será el corazón del servidor web.
const app = express();
const publicPath = `${__dirname}/public`;

// Sirve los archivos estáticos del frontend (HTML, CSS y JS) desde la carpeta public.
app.use(express.static(publicPath));

// Cuando la raíz del proyecto se accede, devolvemos la página principal.
app.get('/', (req, res) => {
  res.sendFile(`${publicPath}/index.html`);
});

// Configuración básica de cabeceras para permitir peticiones desde el navegador.
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Permite que Express lea cuerpos JSON en las peticiones entrantes.
app.use(express.json());

// Montamos las rutas de la API definidas en la carpeta src/routes.
app.use(curriculumRoutes);

// Si nadie manejó la ruta, respondemos con un error 404.
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Manejador global de errores para devolver mensajes claros al cliente.
app.use((error, req, res, next) => {
  res.status(error.statusCode || 500).json({ error: error.message || 'Unexpected error' });
});

// Función útil para crear un servidor HTTP que puede usarse en pruebas.
function createServer() {
  return http.createServer(app);
}

// Solo si este archivo se ejecuta directamente, iniciamos el servidor en el puerto 3000.
if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  app.listen(port, () => {
    console.log(`CURRICULUM_WEB CRUD server running on http://127.0.0.1:${port}`);
  });
}

module.exports = { createServer, app };
