# Sprint 3: Autenticación y Autorización

## Backend

### Instalación
- [x] Instalar: `bcryptjs`, `@types/bcryptjs`
- [x] Instalar: `jsonwebtoken`, `@types/jsonwebtoken`
- [x] Instalar: `express-validator`

### Configuración JWT
- [x] Configurar `JWT_SECRET` en `.env`
- [x] Configurar `JWT_EXPIRES_IN` en `.env`
- [x] Crear `src/config/jwt.ts`
- [x] Funciones para generar/verificar tokens

### Auth Service
- [x] Crear `src/services/auth.service.ts`
- [x] Método `register()`
- [x] Método `login()`
- [x] Método `logout()`
- [x] Método `refreshToken()`
- [x] Método `forgotPassword()`
- [x] Método `resetPassword()`
- [x] Hash de passwords con bcrypt

### Auth Middleware
- [x] Crear `src/middleware/auth.middleware.ts`
- [x] Middleware `verifyToken()`
- [x] Middleware `requireRole()`
- [x] Middleware `requirePermission()`
- [x] Extraer usuario de token

### Auth Controller
- [x] Crear `src/controllers/auth.controller.ts`
- [x] POST `/api/auth/register`
- [x] POST `/api/auth/login`
- [x] POST `/api/auth/logout`
- [x] POST `/api/auth/refresh`
- [x] POST `/api/auth/forgot-password`
- [x] POST `/api/auth/reset-password`
- [x] GET `/api/auth/me` (usuario actual)

### Auth Routes
- [x] Crear `src/routes/auth.routes.ts`
- [x] Validaciones con express-validator
- [x] Registrar rutas en app

### Sesiones
- [x] Crear lógica para guardar sesiones en BD (tabla `sesion`)
- [x] Invalidar sesiones al logout
- [x] Limpiar sesiones expiradas (cron)

### Institución-Usuario
- [x] Manejar relación usuario-institución (tabla `institucionusuario`)
- [x] Asignar institución al usuario en registro
- [x] Validar acceso a una sola institución
- [x] Gestionar permisos por institución

### Seguridad
- [x] Implementar rate limiting en login
- [x] Bloquear usuario tras 5 intentos fallidos
- [x] Validar fuerza de contraseñas
- [x] Sanitizar inputs

---

## Frontend

### Instalación
- [x] Configurar axios interceptors

### Auth Store (Zustand)
- [x] Crear `src/store/authStore.ts`
- [x] Estado: `user`, `token`, `isAuthenticated`
- [x] Acciones: `login()`, `logout()`, `setUser()`
- [x] Persistir en localStorage

### Auth Service
- [x] Crear `src/services/auth.service.ts`
- [x] Método `login()`
- [x] Método `register()`
- [x] Método `logout()`
- [x] Método `getCurrentUser()`
- [x] Método `forgotPassword()`
- [x] Método `resetPassword()`

### Auth Hooks
- [x] Crear `src/hooks/useAuth.ts`
- [x] Hook para login, logout, registro
- [x] Hook para verificar autenticación
- [x] Hook para obtener usuario actual

### Páginas Auth
- [x] Crear `src/pages/auth/Login.tsx`
- [x] Crear `src/pages/auth/Register.tsx`
- [x] Crear `src/pages/auth/ForgotPassword.tsx`
- [x] Crear `src/pages/auth/ResetPassword.tsx`
- [x] Formularios con react-hook-form + zod

### Componentes Auth
- [x] Crear `src/components/login-form.tsx` (shadcn)
- [x] Crear `src/components/signup-form.tsx` (shadcn)
- [x] Crear `src/components/otp-form.tsx` (shadcn)
- [x] Validaciones con zod schemas

### Protección de Rutas
- [x] Crear `src/components/ProtectedRoute.tsx`
- [x] Redirigir a login si no autenticado
- [x] Verificar roles/permisos
- [x] Crear `src/components/PublicRoute.tsx`

### Axios Interceptors
- [x] Interceptor para agregar token a headers
- [x] Interceptor para manejar 401 (logout)
- [x] Interceptor para refresh token

### Navegación
- [x] Actualizar header con usuario logueado
- [x] Botón de logout
- [x] Crear apartados y redireccionamiento según rol

---

## Testing

### Backend Tests
- [ ] Test de registro de usuario
- [ ] Test de login exitoso
- [ ] Test de login fallido
- [ ] Test de token inválido
- [ ] Test de logout
- [ ] Test de forgot password
- [ ] Test de roles y permisos
- [ ] Test de asignación institución-usuario

### Frontend Tests
- [ ] Test de LoginForm
- [ ] Test de RegisterForm
- [ ] Test de ProtectedRoute
- [ ] Test de authStore
- [ ] Test de useAuth hook

---

## Verificación Final
- [ ] Login funcional (backend + frontend)
- [ ] Registro funcional
- [ ] Logout funcional
- [ ] Protección de rutas funciona
- [ ] Token se guarda y envía correctamente
- [ ] Refresh token funciona
- [ ] Forgot/reset password funciona
- [ ] Roles y permisos funcionan
- [ ] Bloqueo por intentos fallidos funciona
- [ ] Sesiones se guardan en BD
- [ ] Tests pasan
