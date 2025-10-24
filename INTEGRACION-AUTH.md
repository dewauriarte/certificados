# Integración de Autenticación - Sistema de Certificados

## ✅ Backend Completado

### API Endpoints (Puerto 4000)
- ✅ POST `/api/auth/register` - Registro de usuarios
- ✅ POST `/api/auth/login` - Login (acepta username o email)
- ✅ POST `/api/auth/logout` - Logout con invalidación de sesión
- ✅ POST `/api/auth/refresh` - Renovar token
- ✅ POST `/api/auth/forgot-password` - Recuperar contraseña
- ✅ POST `/api/auth/reset-password` - Resetear contraseña
- ✅ GET `/api/auth/me` - Obtener usuario actual

### Seguridad Backend
- ✅ Bcrypt para hash de contraseñas (10 rounds)
- ✅ JWT con expiración de 24h
- ✅ Refresh tokens con 7 días de duración
- ✅ Rate limiting: 5 intentos de login cada 15 minutos
- ✅ Bloqueo automático tras 5 intentos fallidos
- ✅ Validación de fuerza de contraseña (8 chars, mayúsculas, minúsculas, números, especiales)
- ✅ Sesiones guardadas en BD PostgreSQL
- ✅ Invalidación de sesiones al logout

### Estructura BD (Tabla usuario)
```sql
- id (UUID)
- username (VARCHAR 50, UNIQUE)
- email (VARCHAR 100, UNIQUE)
- passwordhash (VARCHAR 255)
- dni (VARCHAR 8, UNIQUE, opcional)
- nombres (VARCHAR 150, opcional)
- apellidos (VARCHAR 150, opcional)
- telefono (VARCHAR 20, opcional)
- cargo (VARCHAR 100, opcional)
- intentosfallidos (INT, default 0)
- bloqueado (BOOLEAN, default false)
- activo (BOOLEAN, default true)
```

---

## ✅ Frontend Completado

### Formularios
- ✅ Login: acepta **username o email** + password
- ✅ Register: username, email, password, nombres, apellidos, dni, telefono, cargo
- ✅ Validación con react-hook-form + zod
- ✅ UI moderna con shadcn/ui

### Autenticación
- ✅ Store con Zustand + persistencia en localStorage
- ✅ Tokens JWT almacenados y enviados automáticamente
- ✅ Interceptores Axios configurados
- ✅ Refresh automático de tokens

### Protección de Rutas
- ✅ `ProtectedRoute` - Requiere autenticación
- ✅ Verificación de roles: `requiredRoles={['ADMIN', 'SUPERADMIN']}`
- ✅ Verificación de permisos: `requiredPermissions={['permission.code']}`
- ✅ `PublicRoute` - Acceso sin autenticación (como certificado.minedu.gob.pe)
- ✅ Redirección inteligente post-login

### Navegación
- ✅ Sidebar con datos reales del usuario autenticado
- ✅ Nombre completo: `nombres + apellidos` o `username`
- ✅ Email del usuario mostrado
- ✅ Botón de logout funcional
- ✅ Filtrado de menús según rol (Usuarios solo para ADMIN/SUPERADMIN)
- ✅ Redirección automática según estado de autenticación

---

## 🔄 Flujo de Autenticación

### Login
1. Usuario ingresa **username o email** + password
2. Frontend envía `POST /api/auth/login` con `{ username, password }`
3. Backend verifica credenciales en BD
4. Si válido: genera JWT + guarda sesión en tabla `sesion`
5. Frontend guarda token en localStorage + Zustand store
6. Usuario redirigido a `/dashboard`

### Logout
1. Usuario hace clic en "Cerrar Sesión"
2. Frontend envía `POST /api/auth/logout` con token en header
3. Backend invalida sesión en BD (activa = false)
4. Frontend limpia localStorage + store
5. Usuario redirigido a `/login`

### Protección de Rutas
1. Usuario intenta acceder a ruta protegida
2. `ProtectedRoute` verifica `isAuthenticated` en store
3. Si no autenticado → Redirige a `/login`
4. Si autenticado pero sin rol → Redirige a `/dashboard` con error
5. Si todo OK → Muestra componente

---

## 📝 Estructura de Datos

### LoginCredentials (Frontend → Backend)
```typescript
{
  username: string,  // Puede ser username o email
  password: string
}
```

### RegisterData (Frontend → Backend)
```typescript
{
  username: string,
  email: string,
  password: string,
  nombres?: string,
  apellidos?: string,
  dni?: string,
  telefono?: string,
  cargo?: string
}
```

### AuthResponse (Backend → Frontend)
```typescript
{
  success: boolean,
  data: {
    user: {
      id: string,
      username: string,
      email: string,
      nombres?: string | null,
      apellidos?: string | null,
      roles?: string[],
      permissions?: string[]
    },
    token: string,
    refreshToken?: string
  },
  message?: string
}
```

### User en Store (Frontend)
```typescript
{
  id: string,
  username: string,
  email: string,
  nombres?: string | null,
  apellidos?: string | null,
  roles?: string[],
  permissions?: string[]
}
```

---

## 🔐 Roles y Permisos

### Roles Implementados
- `USER` - Usuario básico
- `ADMIN` - Administrador
- `SUPERADMIN` - Super administrador

### Filtrado de Rutas por Rol
```typescript
// Ejemplo en App.tsx
<Route 
  path="/users" 
  element={
    <ProtectedRoute requiredRoles={['ADMIN', 'SUPERADMIN']}>
      <UsersPage />
    </ProtectedRoute>
  } 
/>

// Ejemplo en sidebar
navMain.filter(item => {
  if (item.title === "Usuarios" && !hasRole('ADMIN') && !hasRole('SUPERADMIN')) {
    return false;
  }
  return true;
})
```

---

## 🌐 Rutas Públicas vs Protegidas

### Públicas (Sin Login)
- `/` - Verificación de certificados
- `/verify` - Verificación de certificados
- `/login` - Login (redirige a dashboard si ya autenticado)
- `/register` - Registro (redirige a dashboard si ya autenticado)
- `/forgot-password` - Recuperar contraseña
- `/reset-password` - Resetear contraseña

### Protegidas (Requieren Login)
- `/dashboard` - Dashboard principal
- `/certificates` - Gestión de certificados
- `/students` - Gestión de estudiantes
- `/users` - Gestión de usuarios (solo ADMIN/SUPERADMIN)
- `/reports` - Reportes
- `/settings` - Configuración

---

## 🔧 Configuración Necesaria

### Backend (.env)
```env
NODE_ENV=development
PORT=4000
DATABASE_URL=postgresql://postgres:root@localhost:5432/certificados_db
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
```

### Frontend (axios config)
```typescript
// Base URL apuntando al backend
baseURL: 'http://localhost:4000'

// Interceptor agrega token automáticamente
headers: {
  Authorization: `Bearer ${token}`
}
```

---

## 🧪 Testing

### Probar Login
```bash
# Con username
POST http://localhost:4000/api/auth/login
{
  "username": "admin",
  "password": "Admin123!@#"
}

# Con email
POST http://localhost:4000/api/auth/login
{
  "username": "admin@ejemplo.com",
  "password": "Admin123!@#"
}
```

### Probar Registro
```bash
POST http://localhost:4000/api/auth/register
{
  "username": "nuevouser",
  "email": "nuevo@ejemplo.com",
  "password": "Password123!@#",
  "nombres": "Juan",
  "apellidos": "Pérez García",
  "dni": "12345678"
}
```

### Probar Logout
```bash
POST http://localhost:4000/api/auth/logout
Headers: {
  Authorization: Bearer <token>
}
```

---

## 📋 Checklist de Verificación

### Backend
- ✅ Servidor corriendo en puerto 4000
- ✅ Base de datos PostgreSQL conectada
- ✅ Tabla `usuario` creada
- ✅ Tabla `sesion` creada
- ✅ Endpoints de auth funcionando
- ✅ JWT_SECRET configurado en .env

### Frontend
- ✅ Axios configurado con baseURL
- ✅ Interceptores funcionando
- ✅ Store de Zustand persistiendo datos
- ✅ Rutas protegidas funcionando
- ✅ Login acepta username o email
- ✅ Logout funcional
- ✅ Sidebar muestra usuario real

---

## 🚀 Próximos Pasos

1. **Crear usuarios de prueba en BD**
   ```sql
   INSERT INTO usuario (username, email, passwordhash, nombres, apellidos, activo)
   VALUES ('admin', 'admin@ejemplo.com', '<hash_bcrypt>', 'Admin', 'Sistema', true);
   ```

2. **Probar flujo completo**
   - Registrar nuevo usuario
   - Hacer login
   - Navegar por rutas protegidas
   - Hacer logout
   - Verificar que no puede acceder sin login

3. **Asignar roles**
   - Crear registros en tabla `rol`
   - Asignar roles en tabla `usuariorol`
   - Probar filtrado de rutas por rol

---

## 📚 Documentación Adicional

- Ver `README-ROUTES.md` en `/frontend/src/components/` para más ejemplos
- Backend API docs: Todos los endpoints están en `/backend/src/routes/auth.routes.ts`
- Schemas de validación: `/backend/src/routes/auth.routes.ts` y `/frontend/src/schemas/auth.schemas.ts`
