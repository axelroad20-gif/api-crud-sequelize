# API REST CRUD - Estudiantes

API RESTful construida con Node.js, Express, PostgreSQL y Sequelize.

## Requisitos
- Node.js
- PostgreSQL

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:
   npm install
3. Crear base de datos en PostgreSQL llamada `estudiantes_db`
4. Copiar `.env.example` y configurar variables:
   cp .env.example .env

## Variables de entorno (.env)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=estudiantes_db
DB_USER=postgres
DB_PASSWORD=tu_contraseña
PORT=3000

## Ejecutar
   node app.js

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/estudiantes | Obtener todos |
| GET | /api/estudiantes/:id | Obtener por ID |
| POST | /api/estudiantes | Crear estudiante |
| PUT | /api/estudiantes/:id | Actualizar estudiante |
| DELETE | /api/estudiantes/:id | Eliminar estudiante |