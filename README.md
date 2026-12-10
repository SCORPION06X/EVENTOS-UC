# EVENTOS UC

## Sistema de Gestión de Eventos Universitarios

Aplicación web desarrollada para la Universidad Continental, orientada a la administración de eventos universitarios, participantes e inscripciones.

El sistema permite gestionar la información de manera organizada mediante una interfaz intuitiva, una API REST y una base de datos MySQL.

---

## Información del proyecto

- **Institución:** Universidad Continental
- **Estudiante:** José Yoel Rodrigo Llanos
- **Docente:** Christian Alonso Vega Cervantes
- **Proyecto:** EF_DAW
- **Repositorio:** [EVENTOS UC - GitHub](https://github.com/SCORPION06X/EVENTOS-UC)

---

## Tecnologías utilizadas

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

---

## Funcionalidades principales

### 1. Gestión de eventos

- Registrar nuevos eventos.
- Consultar eventos registrados.
- Editar información de eventos.
- Eliminar eventos.
- Buscar eventos por nombre.

### 2. Gestión de participantes

- Registrar participantes.
- Consultar participantes.
- Actualizar información.
- Eliminar participantes.

### 3. Gestión de inscripciones

- Inscribir participantes en eventos.
- Consultar participantes inscritos.
- Eliminar inscripciones.
- Validar que no existan inscripciones duplicadas.
- Controlar la capacidad máxima de los eventos.

### 4. Interfaz de usuario

- Panel principal con indicadores estadísticos.
- Navegación entre módulos.
- Diseño adaptable a diferentes tamaños de pantalla.
- Componentes reutilizables.
- Ventanas de confirmación antes de eliminar registros.

---

## Componentes reutilizables

El frontend incorpora los siguientes componentes para mejorar la organización y el mantenimiento del código:

| Componente    | Función                                   |
| ------------- | ----------------------------------------- |
| PageHeader    | Encabezados de las páginas.               |
| SearchBar     | Búsqueda y filtrado de información.       |
| StatCard      | Presentación de indicadores estadísticos. |
| ConfirmDialog | Confirmación de acciones de eliminación.  |

---

## Estructura del proyecto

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

---

## Instalación y ejecución

### Requisitos previos

- Node.js y npm.
- MySQL Server.
- MySQL Workbench.
- Visual Studio Code.

### 1. Clonar el repositorio

```bash
git clone https://github.com/SCORPION06X/EVENTOS-UC.git
cd EVENTOS-UC
```

### 2. Configurar la base de datos

Ejecutar el archivo `database/eventos_uc.sql` en MySQL Workbench.

Configurar las credenciales de conexión en el archivo `.env` dentro de la carpeta `backend`.

No publicar este archivo en GitHub.

Para ejecutar las pruebas de integración también se requiere la base de datos `eventos_uc_test`.

### 3. Instalar dependencias del backend

```bash
cd backend
npm install
```

Iniciar el servidor:

```bash
npm run dev
```

### 4. Instalar dependencias del frontend

Abrir otra terminal:

```bash
cd frontend
npm install
```

Iniciar la aplicación:

```bash
npm run dev
```

---

## Pruebas automatizadas

Se implementaron pruebas para verificar el funcionamiento del frontend, backend y la integración con MySQL.

### Resultados obtenidos

| Área      | Pruebas aprobadas |
| --------- | ----------------: |
| Frontend  |                 6 |
| Backend   |                22 |
| **Total** |            **28** |

**Resultado:** 28 pruebas aprobadas y 0 pruebas fallidas.

### Ejecutar pruebas del frontend

```bash
cd frontend
npm run test:run
```

### Ejecutar pruebas del backend

```bash
cd backend
npm test
```

---

## Compilación

### Frontend

```bash
cd frontend
npm run build
```

### Backend

```bash
cd backend
npm run build
```

---

## Documentación técnica

La documentación técnica completa se encuentra en:

`documentacion/documentacion-tecnica.md`

Incluye arquitectura, estructura del proyecto, diseño de base de datos, módulos, API REST, estrategia de pruebas y resultados obtenidos.

---

## Autor

**José Yoel Rodrigo Llanos**

Proyecto académico desarrollado para la asignatura de Ingeniería Web de la Universidad Continental.

**EVENTOS UC – Sistema de Gestión de Eventos Universitarios.**
