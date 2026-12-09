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
- Implementar pruebas automatizadas para verificar el funcionamiento del sistema.

## 3. TECNOLOGÍAS UTILIZADAS

### 3.1. Frontend

- React: desarrollo de la interfaz de usuario.
- Vite: herramienta de desarrollo y compilación.
- Material UI: componentes visuales.
- React Router: navegación entre módulos.
- Axios: comunicación con la API REST.
- Vitest: ejecución de pruebas automatizadas.
- React Testing Library: herramientas de pruebas de interfaz.

### 3.2. Backend

- Node.js: entorno de ejecución de JavaScript.
- Express: creación de rutas y servicios REST.
- MySQL2: conexión con la base de datos.
- Jest: ejecución de pruebas automatizadas.
- Supertest: pruebas de las rutas HTTP.
- Nodemon: reinicio automático del servidor durante el desarrollo.

### 3.3. Base de datos

MySQL se utiliza para almacenar los eventos, participantes e inscripciones.

## 4. ARQUITECTURA DEL SISTEMA

El proyecto utiliza una arquitectura cliente-servidor.

### 4.1. Frontend

El frontend es responsable de mostrar la información al usuario, recibir los datos de los formularios y comunicarse con el backend mediante Axios.

### 4.2. Backend

El backend recibe las solicitudes HTTP, ejecuta las validaciones y utiliza los modelos para consultar o modificar la información almacenada en MySQL.

### 4.3. Base de datos

MySQL almacena la información de manera estructurada mediante tres tablas relacionadas.

### 4.4. Flujo de comunicación

1. El usuario interactúa con la aplicación React.
2. React realiza una solicitud mediante Axios.
3. Express recibe la solicitud a través de una ruta.
4. El controlador procesa la operación.
5. El modelo ejecuta la consulta SQL.
6. MySQL devuelve los resultados.
7. El backend responde al frontend en formato JSON.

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
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── test/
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
└── README.md
```

## 6. DISEÑO DE LA BASE DE DATOS

La base de datos se denomina `eventos_uc` y contiene tres tablas principales.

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

Almacena los datos personales de los participantes.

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

La tabla utiliza claves foráneas para mantener la integridad referencial y una restricción UNIQUE para evitar inscripciones duplicadas de un mismo participante en un evento.

## 7. MÓDULOS DEL SISTEMA

### 7.1. Gestión de eventos

Permite registrar, visualizar, actualizar y eliminar eventos universitarios.

### 7.2. Gestión de participantes

Permite registrar, consultar, modificar y eliminar participantes.

### 7.3. Gestión de inscripciones

Permite seleccionar un participante y un evento para registrar su inscripción.

También permite consultar las inscripciones realizadas y eliminar registros.

### 7.4. Validación de capacidad

El sistema consulta la capacidad máxima del evento y compara este valor con la cantidad de participantes inscritos.

Si el evento alcanzó su capacidad, el backend rechaza una nueva inscripción.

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

Para verificar el funcionamiento del sistema se implementaron pruebas automatizadas.

### 9.1. Pruebas del frontend

Se utiliza Vitest para verificar los servicios de comunicación con la API.

Pruebas implementadas:

- Verificación inicial del proyecto.
- Obtención de eventos.
- Obtención de participantes.
- Obtención de inscripciones.

Resultado obtenido: 4 pruebas aprobadas y 0 fallidas.

### 9.2. Pruebas del backend

Se utiliza Jest y Supertest para comprobar las respuestas HTTP de la aplicación.

Pruebas implementadas:

- Verificación del funcionamiento del servidor.
- Verificación del estado de la API.

Resultado obtenido: 2 pruebas aprobadas y 0 fallidas.

### 9.3. Prueba de validación de capacidad

Se realizó una prueba controlada reduciendo temporalmente la capacidad de un evento a dos participantes. Al intentar registrar un tercero, el sistema rechazó la inscripción y mostró el mensaje de falta de cupos.

## 10. INSTALACIÓN Y EJECUCIÓN

### 10.1. Base de datos

Ejecutar el archivo `database/eventos_uc.sql` en MySQL Workbench para crear la base de datos y sus tablas.

### 10.2. Backend

Configurar las variables de conexión en el archivo `.env`.

Instalar las dependencias:

```bash
cd backend
npm install
```

Iniciar el servidor:

```bash
npm run dev
```

### 10.3. Frontend

Instalar las dependencias:

```bash
cd frontend
npm install
```

Iniciar la aplicación:

```bash
npm run dev
```

### 10.4. Pruebas

Frontend:

```bash
npm run test:run
```

Backend:

```bash
npm test
```

## 11. CONCLUSIONES

El desarrollo de EVENTOS UC permitió implementar una aplicación web para la gestión de eventos universitarios, participantes e inscripciones.

La integración de React, Node.js, Express y MySQL permitió establecer una comunicación entre la interfaz de usuario, la API REST y la base de datos.

Asimismo, se implementaron validaciones para evitar inscripciones duplicadas y superar la capacidad máxima de los eventos.

Finalmente, se desarrollaron pruebas automatizadas para verificar diferentes funcionalidades del frontend y backend.

## 12. TRABAJOS FUTUROS

- Incorporar pruebas automatizadas para las operaciones CRUD.
- Implementar pruebas de integración para los módulos.
- Optimizar la carga de componentes del frontend.
- Incorporar autenticación y control de acceso.
- Mejorar los reportes y estadísticas de los eventos.
