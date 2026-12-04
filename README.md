# Portafolio: API y aplicación de escritorio

## Requisitos

- Node.js 20 o superior
- PostgreSQL
- Un archivo `.env` con `DATA_BASE_URL`, `PORT` (opcional) y `JWT_SECRET` (mínimo 32 caracteres)

## Iniciar la API

```bash
npm install
npm run dev
```

La API queda disponible en `http://localhost:4000` por defecto. `GET /health` comprueba el estado del servicio.

## Rutas principales

- `POST /auth/registro`: crea una cuenta con rol `user`.
- `POST /auth/login`: inicia sesión y devuelve un JWT.
- `GET /usuarios/perfil`: perfil del usuario autenticado.
- `GET /opiniones` y `GET /opiniones/:id`: consulta pública de opiniones.
- `POST /opiniones`: envío público de una opinión desde el formulario del portafolio.
- `PUT /opiniones/:id` y `DELETE /opiniones/:id`: requieren JWT de administrador.
- El resto de `/usuarios` requiere JWT de administrador.

Envía el token en el encabezado `Authorization: Bearer <token>`. Las contraseñas se almacenan con bcrypt y nunca se incluyen en las respuestas. Al iniciar, las contraseñas antiguas almacenadas sin hash se migran a bcrypt.

## Aplicación de escritorio

```bash
npm run desktop
```

Inicia sesión o crea una cuenta desde la ventana. La app usa `http://localhost:4000` como API; para otro servidor, define `API_BASE_URL` en el entorno antes de abrirla. Los usuarios pueden consultar su perfil y opiniones; los administradores también verán las rutas de gestión de usuarios y opiniones.
