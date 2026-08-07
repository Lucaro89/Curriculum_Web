# Curriculum Web - Proyecto de grado

Este proyecto corresponde a una aplicación web sencilla para mostrar y gestionar información curricular de manera organizada. El objetivo principal fue crear una solución funcional que combine un backend con Node.js y Express, un frontend estático y una estructura modular que facilite su comprensión para estudiantes.

## Objetivo del proyecto

El proyecto busca demostrar cómo construir una aplicación web full-stack básica con:

- un servidor HTTP con Express,
- rutas organizadas por responsabilidades,
- controladores para manejar peticiones,
- servicios para encapsular la lógica principal,
- autenticación básica mediante JWT,
- una interfaz amigable para presentar un currículum profesional.

## Estructura del proyecto

- `server.js`: punto de entrada del servidor.
- `public/`: archivos del frontend (HTML, CSS y JavaScript).
- `src/`: lógica principal del backend separada en rutas, controladores, servicios y middleware.
- `test/`: pruebas básicas para validar el funcionamiento de la API.

## Funcionalidades actuales

- Mostrar un currículo profesional en la interfaz web.
- Autenticación simulada en el frontend con sesión en localStorage.
- API REST para consultar y modificar módulos como perfil, educación y experiencia.
- Protección de rutas CRUD mediante JWT.
- Persistencia básica de datos en un archivo JSON para que no se pierdan al reiniciar el servidor.

## Cómo ejecutar el proyecto

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Inicia el servidor:

   ```bash
   npm run dev
   ```

3. Abre la aplicación en tu navegador:

   ```text
   http://127.0.0.1:3000
   ```

## Credenciales de prueba

Para ingresar a la interfaz de prueba se utilizan estas credenciales:

- Email: `usuario@ejemplo.com`
- Contraseña: `012345`

## Endpoints principales

### Autenticación

- `POST /api/auth/login`: inicia sesión y devuelve un token JWT.

### Salud del servidor

- `GET /api/health`: comprueba que la API esté disponible.

### Módulos del currículo

- `GET /api/modules/:moduleName`: lista elementos de un módulo.
- `GET /api/modules/:moduleName/:id`: obtiene un elemento específico.
- `POST /api/modules/:moduleName`: crea un nuevo elemento.
- `PUT /api/modules/:moduleName/:id`: actualiza un elemento.
- `DELETE /api/modules/:moduleName/:id`: elimina un elemento.

## Nota educativa

Este proyecto fue pensado como una base de aprendizaje para comprender los conceptos de:

- separación de responsabilidades,
- arquitectura básica MVC-like en Node.js,
- manejo de rutas y controladores,
- uso de middleware,
- seguridad con tokens JWT,
- pruebas automatizadas con Node.js.

## Posibles mejoras futuras

Sin cambiar la estructura actual, se pueden agregar mejoras como:

- formulario de edición desde la interfaz,
- conexión real con base de datos,
- manejo de usuarios más completo,
- mejor diseño visual,
- paginación y búsqueda de elementos,
- exportación del currículo en PDF.

## Conclusión

Este proyecto demuestra una solución práctica, escalable y pedagógica para gestionar información curricular de forma ordenada. Sirve como una base sólida para una presentación final de grado, porque combina desarrollo web, lógica de negocio, seguridad básica y una arquitectura comprensible.
