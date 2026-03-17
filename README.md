# API de Gestión de Artículos

## Descripción

Este proyecto es una API REST desarrollada con Node.js, Express y MongoDB que permite la gestión de usuarios y artículos con autenticación y control de roles mediante JWT.

---

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt

---

## Funcionalidades

### Autenticación

- Registro de usuarios con contraseña encriptada
- Login con generación de token JWT

### Autorización por roles

- **Admin**: puede crear artículos
- **Standard**: solo puede consultar artículos

---

## Endpoints

### Registro

**POST** `/api/auth/register`

#### Body

```json
{
  "username": "user",
  "password": "123456",
  "role": "standard"
}
```

---

### Login

**POST** `/api/auth/login`

#### Body

```json
{
  "username": "admin",
  "password": "123456"
}
```

#### Respuesta

```json
{
  "token": "..."
}
```

---

### Crear artículo (Solo Admin)

**POST** `/api/articles`

#### Headers

```
Authorization: Bearer TOKEN
```

#### Body

```json
{
  "title": "Laptop",
  "description": "Buen equipo",
  "price": 2500
}
```

---

### Obtener artículos

**GET** `/api/articles`

#### Headers

```
Authorization: Bearer TOKEN
```

---

## Configuración

### Variables de entorno

Este proyecto requiere un archivo `.env` en la raíz con las siguientes variables:

```env
PORT=3000
MONGO_URI=tu_cadena_de_conexion_mongodb
JWT_SECRET=tu_clave_secreta
```

| **Nota**: Puedes usar MongoDB Atlas o una base de datos local.

---

## Ejecución

```bash
npm install
npm run dev
```

---

## Pruebas

Las pruebas se realizaron utilizando `curl` desde la terminal.

---

## Autor

Samuel Valencia Agudelo