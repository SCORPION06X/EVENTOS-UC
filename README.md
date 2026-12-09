# 🎓 EVENTOS UC

## Sistema de Gestión de Eventos Universitarios

**Universidad Continental – Proyecto EF_DAW**

Aplicación web desarrollada para facilitar la administración de eventos universitarios, el registro de participantes y la gestión de inscripciones mediante una plataforma integrada con una base de datos MySQL.

---

## 📌 1. Descripción del proyecto

EVENTOS UC es un sistema web que permite gestionar de manera organizada las actividades y eventos universitarios.

La plataforma facilita el registro y administración de eventos, la gestión de participantes y el control de inscripciones, permitiendo mantener la información centralizada y actualizada.

El proyecto utiliza una arquitectura cliente-servidor, integrando React en el frontend, Node.js y Express en el backend, y MySQL como sistema de gestión de base de datos.

## 🎯 2. Objetivos

### Objetivo general

Desarrollar una aplicación web para gestionar eventos universitarios, participantes e inscripciones mediante una interfaz intuitiva y una API REST conectada a una base de datos relacional.

### Objetivos específicos

- Implementar operaciones CRUD para eventos y participantes.
- Gestionar las inscripciones de los participantes.
- Evitar inscripciones duplicadas.
- Controlar la capacidad máxima de los eventos.
- Integrar el frontend con el backend.
- Implementar pruebas automatizadas para verificar el funcionamiento del sistema.

## ⚙️ 3. Tecnologías utilizadas

### Frontend

- React
- Vite
- Material UI
- React Router
- Axios
- Vitest
- React Testing Library

### Backend

- Node.js
- Express
- MySQL2
- Jest
- Supertest
- Nodemon
- dotenv

### Base de datos

- MySQL
- MySQL Workbench

### Control de versiones

- Git
- GitHub

## 🚀 4. Funcionalidades principales

### Gestión de eventos

- Registrar nuevos eventos.
- Consultar eventos registrados.
- Actualizar información de eventos.
- Eliminar eventos.

### Gestión de participantes

- Registrar participantes.
- Consultar participantes.
- Actualizar sus datos.
- Eliminar participantes.

### Gestión de inscripciones

- Inscribir participantes en eventos.
- Consultar las inscripciones realizadas.
- Eliminar inscripciones.
- Relacionar participantes con sus respectivos eventos.

### Validaciones del sistema

- Evitar inscripciones duplicadas.
- Controlar la capacidad máxima de cada evento.
- Validar la disponibilidad de cupos antes de registrar una inscripción.
- Mantener la integridad de las relaciones mediante claves foráneas.

## 🏗️ 5. Arquitectura del sistema

El sistema utiliza una arquitectura cliente-servidor compuesta por tres elementos principales:

1. **Frontend:** desarrollado con React, permite la interacción con el usuario.
2. **Backend:** desarrollado con Node.js y Express, procesa las solicitudes y ejecuta las operaciones.
3. **Base de datos:** MySQL almacena los eventos, participantes e inscripciones.

### Flujo de funcionamiento

Usuario → React → Axios → API REST (Express) → Modelos → MySQL.

## 📁 6. Estructura del proyecto

```text
EF_DAW/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── tests/
│   ├── server.js
│   └── package.json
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
├── README.md
└── .gitignore
```

## 🗄️ 7. Base de datos

La base de datos principal se denomina `eventos_uc` y contiene tres tablas relacionadas:

| Tabla         | Descripción                              |
| ------------- | ---------------------------------------- |
| eventos       | Almacena los eventos universitarios.     |
| participantes | Almacena los datos de los participantes. |
| inscripciones | Relaciona participantes con eventos.     |

Se utilizan claves primarias, claves foráneas y restricciones de unicidad para mantener la integridad de los datos.

El script SQL se encuentra en:

`database/eventos_uc.sql`

Para las pruebas de integración se utiliza una base de datos independiente denominada `eventos_uc_test`.

## 🔌 8. API REST

Las principales rutas implementadas son:

| Método | Endpoint                 | Funcionalidad           |
| ------ | ------------------------ | ----------------------- |
| GET    | `/api/eventos`           | Listar eventos          |
| POST   | `/api/eventos`           | Registrar evento        |
| PUT    | `/api/eventos/:id`       | Actualizar evento       |
| DELETE | `/api/eventos/:id`       | Eliminar evento         |
| GET    | `/api/participantes`     | Listar participantes    |
| POST   | `/api/participantes`     | Registrar participante  |
| PUT    | `/api/participantes/:id` | Actualizar participante |
| DELETE | `/api/participantes/:id` | Eliminar participante   |
| GET    | `/api/inscripciones`     | Listar inscripciones    |
| POST   | `/api/inscripciones`     | Registrar inscripción   |
| DELETE | `/api/inscripciones/:id` | Eliminar inscripción    |

## 🧪 9. Pruebas automatizadas

Se implementaron pruebas automatizadas para verificar el funcionamiento del frontend, backend y la integración con MySQL.

### Frontend

- Prueba inicial de la aplicación.
- Prueba del servicio de eventos.
- Prueba del servicio de participantes.
- Prueba del servicio de inscripciones.

**Resultado: 4 pruebas aprobadas.**

### Backend

- Pruebas generales de la API.
- Pruebas de rutas de eventos.
- Pruebas de rutas de participantes.
- Pruebas de rutas de inscripciones.
- Pruebas de conexión con MySQL.
- Pruebas de integración CRUD.
- Validación de inscripciones duplicadas y control de cupos.

**Resultado: 22 pruebas aprobadas.**

### Resultado general

| Componente | Pruebas aprobadas | Pruebas fallidas |
| ---------- | ----------------: | ---------------: |
| Frontend   |                 4 |                0 |
| Backend    |                22 |                0 |
| **Total**  |            **26** |            **0** |

Las pruebas de integración utilizan una base de datos independiente para evitar modificar la información principal.

## 💻 10. Instalación y ejecución

### Requisitos previos

- Node.js y npm.
- MySQL Server.
- MySQL Workbench.
- Visual Studio Code.
- Git.

### Paso 1. Clonar el repositorio

```bash
git clone https://github.com/SCORPION06X/EVENTOS-UC.git
```

Ingresar a la carpeta:

```bash
cd EVENTOS-UC
```

### Paso 2. Configurar la base de datos

1. Abrir MySQL Workbench.
2. Ejecutar el archivo `database/eventos_uc.sql`.
3. Crear la base de datos `eventos_uc`.
4. Configurar las credenciales de conexión en el archivo `.env` del backend.

El archivo `.env` es local y no debe publicarse en GitHub.

### Paso 3. Instalar y ejecutar el backend

```bash
cd backend
npm install
npm run dev
```

El servidor utiliza el puerto configurado en las variables de entorno o el puerto 3000 por defecto.

### Paso 4. Instalar y ejecutar el frontend

Abrir una segunda terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite mostrará la dirección local para acceder a la aplicación desde el navegador.

## 🧪 11. Ejecución de pruebas

### Pruebas del frontend

Desde la carpeta `frontend`:

```bash
npm run test:run
```

### Pruebas del backend

Desde la carpeta `backend`:

```bash
npm test
```

### Compilación del frontend

```bash
npm run build
```

### Verificación del backend

```bash
npm run build
```

## 📚 12. Documentación técnica

La documentación técnica completa del proyecto se encuentra en:

`documentacion/documentacion-tecnica.md`

Incluye la arquitectura, estructura, diseño de la base de datos, módulos, API REST, estrategia de pruebas y resultados obtenidos.

## 👨‍💻 13. Autor

**Estudiante:** José Yoel Rodrigo Llanos  
**Institución:** Universidad Continental  
**Proyecto académico:** EF_DAW

## 🔗 14. Repositorio

Código fuente del proyecto:

https://github.com/SCORPION06X/EVENTOS-UC

---

**EVENTOS UC – Gestión organizada de eventos universitarios.**
