# Manual de Usuario 

Este documento explica cómo utilizar la API paso a paso usando curl.

---

## 1. Registrar usuario

```bash
curl -X POST http://localhost:3000/api/auth/register \
-H "Content-Type: application/json" \
-d '{"username":"user","password":"123456","role":"standard"}'
```

---

## 2. Iniciar sesión

```bash
curl -X POST http://localhost:3000/api/auth/login \
-H "Content-Type: application/json" \
-d '{"username":"admin","password":"123456"}'
```

Guardar el token:

```bash
TOKEN="pegar_token_aqui"
```

---

## 3. Crear artículo (solo admin)

```bash
curl -X POST http://localhost:3000/api/articles \
-H "Content-Type: application/json" \
-H "Authorization: Bearer $TOKEN" \
-d '{"title":"Laptop","description":"Buen equipo","price":2500}'
```

---

## 4. Intento de usuario estándar

Debe fallar:

```bash
curl -X POST http://localhost:3000/api/articles \
-H "Content-Type: application/json" \
-H "Authorization: Bearer $TOKEN" \
-d '{"title":"Celular","description":"iPhone","price":3000}'
```

---

## 5. Consultar artículos

```bash
curl -X GET http://localhost:3000/api/articles \
-H "Authorization: Bearer $TOKEN"
```

---

## Notas

- El token JWT es obligatorio para acceder a rutas protegidas
- Los usuarios estándar no pueden crear artículos
- Las contraseñas están protegidas con hash