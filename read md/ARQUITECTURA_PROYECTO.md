# Arquitectura del proyecto

## Objetivo

Separar claramente las responsabilidades del frontend, del backend y de la documentación para mantener un proyecto más limpio, escalable y fácil de mantener, sin cambiar la funcionalidad actual.

## Estructura general

```text
Curriculum_Web_NodeJS_Express_React/
├── css/                   # Estilos visuales del frontend
├── js/                    # Lógica del cliente en JavaScript
├── src/                   # Backend Express y lógica de negocio
│   ├── controllers/       # Manejo de peticiones HTTP
│   ├── routes/            # Definición de rutas de la API
│   └── services/          # Lógica de negocio y estado del currículo
├── test/                  # Pruebas automatizadas
├── read md/               # Documentación del proyecto
├── index.html             # Punto de entrada visual de la aplicación
├── package.json           # Configuración del proyecto y dependencias
├── server.js              # Punto de entrada del servidor Express
```

## Roles por carpeta y archivo

### Raíz del proyecto

- package.json: define dependencias, scripts de ejecución y metadata del proyecto.
- server.js: inicia la aplicación Express, monta las rutas y expone el servidor para pruebas o ejecución.
- index.html: contiene la interfaz principal que carga la aplicación del cliente.

### css/

- Contiene los estilos globales de la interfaz.
- Su responsabilidad es únicamente la presentación visual.
- No debe contener lógica de negocio ni lógica del servidor.

### js/

- Contiene la lógica del lado cliente que interactúa con la interfaz.
- Aquí se agrupan los módulos que controlan eventos, renderizado y comportamiento de la UI.
- Su rol es exclusivamente frontend.

Archivos actuales:

- app.js: inicialización general de la aplicación del cliente.
- auth.js: lógica relacionada con autenticación o acceso de la interfaz.
- data.js: manejo de datos del cliente o helpers de datos.
- react-app.js: integración o arranque de React dentro de la aplicación.
- renderer.js: funciones para pintar o actualizar la interfaz.
- script.js: lógica general de interacción del navegador.
- ui.js: utilidades para la capa visual y manipulación del DOM.

### src/

- Contiene la arquitectura backend de la aplicación.
- Se organiza por capas para separar rutas, controladores y lógica de negocio.

#### src/routes/

- Define las rutas HTTP de la API.
- Se encarga de recibir solicitudes y delegar a los controladores correspondientes.
- No debe contener lógica de negocio ni manipulación directa de datos.

#### src/controllers/

- Recibe las peticiones HTTP, extrae datos de la solicitud y devuelve respuestas.
- Actúa como puente entre la ruta y el servicio.
- No debe manejar directamente la lógica compleja del negocio.

#### src/services/

- Contiene la lógica de negocio, validaciones y manipulación del estado del currículo.
- Es el corazón del procesamiento de los datos.
- Mantiene la lógica independiente de la capa HTTP.

### test/

- Guarda las pruebas automatizadas del proyecto.
- Permite verificar que las operaciones CRUD y la API sigan funcionando correctamente.

### read md/

- Almacena documentación técnica y guías del proyecto.
- Aquí deben ir instrucciones, explicaciones de arquitectura, procesos y referencias de uso.

## Principios de arquitectura recomendados

1. Mantener el backend en src y el frontend en js.
2. Evitar mezclar lógica de negocio en rutas o controladores.
3. Mantener server.js como único punto de entrada del servidor.
4. Reservar la carpeta test para pruebas y no para código funcional.
5. Mantener la documentación en read md para que la estructura sea más comprensible.

## Nota de compatibilidad

Esta propuesta solo redefine roles y organización conceptual del proyecto. No modifica la funcionalidad actual ni rompe la ejecución existente.
