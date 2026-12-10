# DOCUMENTACIÓN TÉCNICA

# EVENTOS UC

## Sistema de Gestión de Eventos Universitarios

**Institución:** Universidad Continental  
**Estudiante:** José Yoel Rodrigo Llanos  
**Docente:** Christian Alonso Vega Cervantes  
**Proyecto:** EF_DAW

---

## 1. INTRODUCCIÓN

EVENTOS UC es una aplicación web desarrollada para facilitar la gestión de eventos universitarios. El sistema permite registrar eventos, administrar participantes y gestionar las inscripciones.

La aplicación utiliza una arquitectura cliente-servidor, donde el frontend desarrollado con React se comunica con un backend construido con Node.js y Express. La información se almacena en una base de datos MySQL.

El sistema incorpora operaciones CRUD, validaciones para el registro de inscripciones, componentes reutilizables para mejorar la organización de la interfaz y pruebas automatizadas para verificar el funcionamiento de sus principales funcionalidades.

## 2. OBJETIVOS DEL PROYECTO

### 2.1. Objetivo general

Desarrollar una aplicación web que permita administrar eventos universitarios, participantes e inscripciones mediante una interfaz intuitiva y una API conectada a una base de datos relacional.

### 2.2. Objetivos específicos

- Implementar operaciones CRUD para la gestión de eventos.
- Implementar operaciones CRUD para la gestión de participantes.
- Permitir la inscripción de participantes en eventos.
- Evitar registros de inscripción duplicados.
- Validar la capacidad máxima de cada evento.
- Integrar el frontend con el backend mediante una API REST.
- Implementar componentes reutilizables en React.
- Incorporar funcionalidades de búsqueda y confirmación de acciones.
- Implementar pruebas automatizadas unitarias y de integración.
- Comprobar la comunicación entre el backend y la base de datos MySQL.

## 3. TECNOLOGÍAS UTILIZADAS

### 3.1. Frontend

- React: desarrollo de la interfaz de usuario.
- Vite: herramienta de desarrollo y compilación.
- Material UI: componentes visuales.
- React Router: navegación entre módulos.
- Axios: comunicación con la API REST.
- Vitest: ejecución de pruebas automatizadas.
- React Testing Library: herramientas para pruebas del frontend.

### 3.2. Backend

- Node.js: entorno de ejecución de JavaScript.
- Express: creación de rutas y servicios REST.
- MySQL2: conexión con la base de datos.
- Jest: ejecución de pruebas automatizadas.
- Supertest: pruebas de las rutas HTTP.
- Nodemon: reinicio automático del servidor durante el desarrollo.
- dotenv: gestión de variables de entorno.

### 3.3. Base de datos

MySQL se utiliza para almacenar los eventos, participantes e inscripciones mediante tablas relacionadas, claves primarias, claves foráneas y restricciones de unicidad.

## 4. ARQUITECTURA DEL SISTEMA

El proyecto utiliza una arquitectura cliente-servidor.

### 4.1. Frontend

El frontend es responsable de mostrar la información al usuario, recibir los datos de los formularios y comunicarse con el backend mediante Axios.

La interfaz está organizada mediante páginas y componentes reutilizables que permiten mantener una estructura visual uniforme y facilitar el mantenimiento del código.

Los principales componentes reutilizables implementados son:

- **PageHeader:** presenta los títulos, descripciones y elementos informativos de las páginas.
- **SearchBar:** proporciona una barra de búsqueda reutilizable para filtrar información.
- **StatCard:** muestra indicadores y estadísticas mediante tarjetas visuales.
- **ConfirmDialog:** presenta una ventana de confirmación antes de ejecutar acciones de eliminación.

También se implementó una búsqueda de eventos por nombre, que permite filtrar los resultados sin distinguir entre mayúsculas, minúsculas ni tildes.

### 4.2. Backend

El backend recibe las solicitudes HTTP, ejecuta las validaciones y utiliza los modelos para consultar o modificar la información almacenada en MySQL.

Su organización contempla:

- **Routes:** definición de las rutas de la API.
- **Controllers:** procesamiento de las solicitudes y respuestas.
- **Models:** ejecución de las consultas a la base de datos.
- **Config:** configuración de la conexión con MySQL.

### 4.3. Base de datos

MySQL almacena la información de manera estructurada mediante tres tablas principales: eventos, participantes e inscripciones.

### 4.4. Flujo de comunicación

1. El usuario interactúa con la aplicación React.
2. React realiza una solicitud mediante Axios.
3. Express recibe la solicitud a través de una ruta.
4. El controlador procesa la operación.
5. El modelo ejecuta la consulta SQL.
6. MySQL devuelve los resultados.
7. El backend responde al frontend en formato JSON.
8. React actualiza la información presentada al usuario.

## 5. ESTRUCTURA DEL PROYECTO

```text
EF_DAW/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── tests/
│   │   ├── app.test.js
│   │   ├── eventoRoutes.test.js
│   │   ├── participanteRoutes.test.js
│   │   ├── inscripcionRoutes.test.js
│   │   ├── integracion.test.js
│   │   ├── eventosIntegracion.test.js
│   │   ├── participantesIntegracion.test.js
│   │   └── inscripcionesIntegracion.test.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── PageHeader.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   ├── pages/
│   │   ├── services/
│   │   ├── test/
│   │   └── App.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── database/
│   └── eventos_uc.sql
│
├── documentacion/
│   └── documentacion-tecnica.md
│
├── README.md
└── .gitignore
```

**Nota:** El archivo `.env` contiene las credenciales de conexión y se mantiene localmente, sin publicarse en GitHub.

## 6. DISEÑO DE LA BASE DE DATOS

La base de datos principal se denomina `eventos_uc` y contiene tres tablas relacionadas.

Para las pruebas de integración también se creó una base de datos independiente denominada `eventos_uc_test`, con la misma estructura, para evitar modificar los registros de la base de datos principal.

### 6.1. Tabla eventos

Almacena los datos de los eventos universitarios.

Campos principales:

- id: identificador del evento.
- nombre: nombre del evento.
- descripcion: información del evento.
- fecha: fecha de realización.
- lugar: ubicación del evento.
- capacidad: cantidad máxima de participantes.
- created_at: fecha de creación del registro.

### 6.2. Tabla participantes

Almacena los datos de los participantes.

Campos principales:

- id: identificador del participante.
- nombres: nombres del participante.
- apellidos: apellidos del participante.
- correo: correo electrónico único.
- telefono: número telefónico.
- created_at: fecha de creación del registro.

### 6.3. Tabla inscripciones

Relaciona a los participantes con los eventos.

Campos principales:

- id: identificador de la inscripción.
- participante_id: referencia al participante.
- evento_id: referencia al evento.
- fecha_inscripcion: fecha de registro.

La tabla utiliza claves foráneas para mantener la integridad referencial y una restricción UNIQUE para evitar que un mismo participante se inscriba más de una vez en el mismo evento.

## 7. MÓDULOS DEL SISTEMA

### 7.1. Gestión de eventos

Permite registrar, visualizar, actualizar y eliminar eventos universitarios.

Incluye una barra de búsqueda que permite localizar eventos por su nombre, facilitando la consulta cuando existe una mayor cantidad de registros.

### 7.2. Gestión de participantes

Permite registrar, consultar, modificar y eliminar participantes.

### 7.3. Gestión de inscripciones

Permite seleccionar un participante y un evento para registrar su inscripción.

También permite consultar las inscripciones realizadas y eliminar registros mediante una ventana de confirmación.

### 7.4. Validación de capacidad

El sistema consulta la capacidad máxima del evento y compara este valor con la cantidad de participantes inscritos.

Si el evento alcanzó su capacidad, el backend rechaza una nueva inscripción y devuelve una respuesta de conflicto HTTP 409.

### 7.5. Validación de inscripciones duplicadas

La base de datos utiliza una restricción UNIQUE sobre los campos participante_id y evento_id.

Cuando se intenta registrar una inscripción duplicada, el sistema rechaza la operación y comunica el resultado mediante una respuesta HTTP 409.

### 7.6. Confirmación de eliminación

Se implementó el componente reutilizable ConfirmDialog en los módulos de eventos, participantes e inscripciones.

Antes de eliminar un registro, el sistema presenta una ventana con dos opciones:

- Cancelar: cierra la ventana y conserva el registro.
- Eliminar: confirma la acción y ejecuta la operación correspondiente mediante la API.

Esta funcionalidad ayuda a prevenir eliminaciones accidentales y mantiene una experiencia uniforme en los diferentes módulos.

## 8. INTEGRACIÓN CON LA API REST

El frontend utiliza Axios para comunicarse con el backend.

Las rutas principales implementadas son:

| Método | Endpoint               | Función                 |
| ------ | ---------------------- | ----------------------- |
| GET    | /api/eventos           | Listar eventos          |
| POST   | /api/eventos           | Registrar evento        |
| PUT    | /api/eventos/:id       | Actualizar evento       |
| DELETE | /api/eventos/:id       | Eliminar evento         |
| GET    | /api/participantes     | Listar participantes    |
| POST   | /api/participantes     | Registrar participante  |
| PUT    | /api/participantes/:id | Actualizar participante |
| DELETE | /api/participantes/:id | Eliminar participante   |
| GET    | /api/inscripciones     | Listar inscripciones    |
| POST   | /api/inscripciones     | Registrar inscripción   |
| DELETE | /api/inscripciones/:id | Eliminar inscripción    |

## 9. ESTRATEGIA DE PRUEBAS

Para verificar el funcionamiento del sistema se implementaron pruebas automatizadas utilizando Vitest, Jest y Supertest.

Las pruebas se organizaron en dos áreas: frontend y backend.

### 9.1. Pruebas del frontend

Se utiliza Vitest y React Testing Library para verificar los servicios, la comprobación inicial de la aplicación y el comportamiento de la pantalla de gestión de eventos.

Pruebas implementadas:

- Verificación inicial del proyecto.
- Prueba del servicio de eventos.
- Prueba del servicio de participantes.
- Prueba del servicio de inscripciones.
- Verificación de la búsqueda de eventos por nombre.
- Verificación del mensaje cuando no existen coincidencias en la búsqueda.

**Resultado obtenido:**

- 6 pruebas aprobadas.
- 0 pruebas fallidas.
- 5 archivos de prueba ejecutados.

### 9.2. Pruebas del backend

Se utiliza Jest y Supertest para comprobar las respuestas HTTP de la aplicación y el funcionamiento de sus rutas.

Pruebas implementadas:

- Verificación del funcionamiento del servidor.
- Verificación del estado de la API.
- Obtención de eventos.
- Obtención de participantes.
- Obtención de inscripciones.
- Registro de inscripciones.
- Validación de inscripciones duplicadas.
- Validación de eventos sin cupos disponibles.

**Resultado obtenido:**

- 22 pruebas aprobadas.
- 0 pruebas fallidas.
- 8 suites de pruebas ejecutadas.

### 9.3. Pruebas de integración con MySQL

Se creó una base de datos independiente llamada `eventos_uc_test` para ejecutar pruebas de integración sin modificar la información de la base de datos principal.

Se implementaron las siguientes pruebas:

**A. Conexión y estructura de la base de datos**

- Comprobar la conexión de Node.js con MySQL.
- Verificar la existencia de las tablas eventos, participantes e inscripciones.

Resultado: 2 pruebas aprobadas.

**B. Integración del módulo de eventos**

- Registrar un evento.
- Consultar un evento por su identificador.
- Actualizar los datos de un evento.
- Eliminar un evento.

Resultado: 4 pruebas aprobadas.

**C. Integración del módulo de participantes**

- Registrar un participante.
- Consultar un participante por su identificador.
- Actualizar los datos de un participante.
- Eliminar un participante.

Resultado: 4 pruebas aprobadas.

**D. Integración del módulo de inscripciones**

- Registrar una inscripción.
- Consultar una inscripción y sus datos relacionados.
- Rechazar inscripciones duplicadas.
- Eliminar una inscripción.

Resultado: 4 pruebas aprobadas.

Las pruebas utilizan registros temporales y operaciones de limpieza para evitar conservar los datos generados durante su ejecución.

### 9.4. Validación del control de capacidad

Se realizó una prueba controlada reduciendo temporalmente la capacidad de un evento a dos participantes.

Al intentar registrar un tercer participante, el sistema rechazó la inscripción y mostró el mensaje de falta de cupos.

También se incorporó una prueba automatizada de ruta para verificar que el backend responda correctamente cuando el modelo informa que el evento no tiene cupos disponibles.

### 9.5. Resumen general de resultados

| Área      | Archivos o suites | Pruebas aprobadas |
| --------- | ----------------: | ----------------: |
| Frontend  |        5 archivos |                 6 |
| Backend   |          8 suites |                22 |
| **Total** |            **13** |            **28** |

**Resultado general:** 28 pruebas aprobadas y 0 pruebas fallidas en las ejecuciones realizadas.

## 10. COMPILACIÓN Y VERIFICACIÓN DEL PROYECTO

### 10.1. Compilación del frontend

Se ejecutó el comando:

```bash
npm run build
```

Resultado de la última compilación:

- 998 módulos transformados.
- Archivo HTML generado correctamente.
- Archivo CSS generado correctamente.
- Archivo JavaScript generado correctamente.
- Compilación finalizada satisfactoriamente.

Se identificó una advertencia relacionada con el tamaño del archivo JavaScript principal, que alcanza 597.33 kB después de la minificación y 186.27 kB comprimido con gzip.

Esta advertencia no impidió la compilación y no representa un error de ejecución.

### 10.2. Verificación del backend

Se ejecutó:

```bash
npm run build
```

El comando realiza una comprobación de sintaxis mediante Node.js para los archivos `server.js` y `src/app.js`.

La ejecución finalizó sin errores.

### 10.3. Verificación automatizada

Se ejecutaron nuevamente las pruebas del frontend y backend después de implementar los componentes reutilizables.

Resultados:

- Frontend: 6 pruebas aprobadas.
- Backend: 22 pruebas aprobadas.
- Total: 28 pruebas aprobadas.

## 11. INSTALACIÓN Y EJECUCIÓN

### 11.1. Requisitos

- Node.js y npm.
- MySQL Server.
- MySQL Workbench.
- Visual Studio Code.

### 11.2. Base de datos

Ejecutar el archivo `database/eventos_uc.sql` en MySQL Workbench para crear la base de datos principal y sus tablas.

Configurar las variables de conexión en el archivo local `.env` del backend.

Para ejecutar las pruebas de integración, también debe existir la base de datos `eventos_uc_test` con las mismas tres tablas.

### 11.3. Backend

Abrir una terminal en la carpeta del proyecto:

```bash
cd backend
npm install
```

Iniciar el servidor:

```bash
npm run dev
```

### 11.4. Frontend

Abrir otra terminal:

```bash
cd frontend
npm install
```

Iniciar la aplicación:

```bash
npm run dev
```

### 11.5. Ejecución de pruebas

Frontend:

```bash
cd frontend
npm run test:run
```

Backend:

```bash
cd backend
npm test
```

### 11.6. Compilación

Frontend:

```bash
cd frontend
npm run build
```

Backend:

```bash
cd backend
npm run build
```

## 12. CONTROL DE VERSIONES

El proyecto utiliza Git y GitHub para el control de versiones y el almacenamiento del código fuente.

Repositorio:

https://github.com/SCORPION06X/EVENTOS-UC

Se utiliza la rama principal `main` para almacenar los avances del proyecto y registrar los cambios mediante commits.

El archivo `.gitignore` evita publicar dependencias instaladas, archivos de compilación y credenciales locales.

## 13. CONCLUSIONES

El desarrollo de EVENTOS UC permitió implementar una aplicación web para la gestión de eventos universitarios, participantes e inscripciones.

La integración de React, Node.js, Express y MySQL permitió establecer una comunicación entre la interfaz de usuario, la API REST y la base de datos.

Asimismo, se implementaron validaciones para evitar inscripciones duplicadas y superar la capacidad máxima de los eventos.

En el frontend se incorporaron componentes reutilizables que permiten mantener una estructura visual uniforme, facilitar el mantenimiento del código y mejorar la experiencia del usuario. También se implementaron funcionalidades de búsqueda y confirmación de eliminación en los módulos correspondientes.

Se desarrollaron pruebas automatizadas para verificar los servicios del frontend, las funcionalidades de búsqueda, las rutas del backend y las operaciones de integración con MySQL.

Los resultados obtenidos fueron satisfactorios: 28 pruebas automatizadas aprobadas y ninguna fallida en las ejecuciones realizadas.

Finalmente, se verificó la compilación del frontend, la sintaxis del backend y se mantuvo el proyecto bajo control de versiones mediante Git y GitHub.

## 14. TRABAJOS FUTUROS

- Ampliar las pruebas automatizadas de los componentes visuales del frontend.
- Incorporar pruebas adicionales de validación de datos y manejo de errores.
- Optimizar la carga de componentes del frontend para reducir el tamaño del archivo JavaScript principal.
- Incorporar autenticación y control de acceso para diferentes tipos de usuarios.
- Mejorar los reportes y estadísticas de los eventos.
- Implementar nuevas funcionalidades para facilitar la administración de actividades universitarias.
