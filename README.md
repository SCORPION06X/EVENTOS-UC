# EVENTOS UC

## Sistema de Gestión de Eventos Universitarios

Proyecto desarrollado para la Universidad Continental.

### 1. Descripción del proyecto

EVENTOS UC es una aplicación web que permite gestionar eventos universitarios, registrar participantes y administrar las inscripciones.

### 2. Tecnologías utilizadas

**Frontend**

- React
- Vite
- Material UI
- Axios
- Vitest
- React Testing Library

**Backend**

- Node.js
- Express
- MySQL2
- Jest
- Supertest

**Base de datos**

- MySQL

### 3. Funcionalidades

- Registrar, consultar, actualizar y eliminar eventos.
- Registrar, consultar, actualizar y eliminar participantes.
- Inscribir participantes en eventos.
- Consultar las personas inscritas en cada evento.
- Evitar inscripciones duplicadas.
- Validar la capacidad disponible de los eventos.

### 4. Estructura del proyecto

```text
EF_DAW/
├── backend/
├── frontend/
├── database/
└── README.md
```

### 5. Instalación y ejecución

**Backend**

```bash
cd backend
npm install
npm run dev
```

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

Configurar las credenciales de MySQL en el archivo `.env` del backend.

### 6. Base de datos

El script de creación de las tablas se encuentra en:

`database/eventos_uc.sql`

### 7. Pruebas automatizadas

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

### 8. Autor

Estudiante: José Yoel Rodrigo Llanos

Universidad Continental
