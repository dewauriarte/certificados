# Guía de Protección de Rutas

## Componentes Disponibles

### 1. ProtectedRoute
Protege rutas que requieren autenticación y opcionalmente roles/permisos específicos.

#### Uso Básico
```tsx
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  } 
/>
```

#### Con Verificación de Roles
```tsx
<Route 
  path="/admin" 
  element={
    <ProtectedRoute requiredRoles={['ADMIN', 'SUPERADMIN']}>
      <AdminPage />
    </ProtectedRoute>
  } 
/>
```

#### Con Verificación de Permisos
```tsx
<Route 
  path="/certificates/edit" 
  element={
    <ProtectedRoute requiredPermissions={['certificates.edit', 'certificates.delete']}>
      <EditCertificatePage />
    </ProtectedRoute>
  } 
/>
```

#### Comportamiento
- ✅ Redirige a `/login` si no está autenticado
- ✅ Preserva la ruta de destino para redirección post-login
- ✅ Verifica roles específicos si se proporcionan
- ✅ Verifica permisos específicos si se proporcionan
- ✅ Redirige a `/dashboard` con mensaje de error si no tiene permisos

---

### 2. PublicRoute
Para rutas accesibles sin autenticación, similar a https://certificado.minedu.gob.pe/

#### Uso Básico (Acceso Público Total)
```tsx
<Route 
  path="/verify" 
  element={
    <PublicRoute>
      <VerifyCertificatePage />
    </PublicRoute>
  } 
/>
```

#### Para Páginas de Autenticación (Login/Register)
```tsx
<Route 
  path="/login" 
  element={
    <PublicRoute redirectIfAuthenticated>
      <Login />
    </PublicRoute>
  } 
/>
```

#### Con Redirección Personalizada
```tsx
<Route 
  path="/register" 
  element={
    <PublicRoute redirectIfAuthenticated redirectTo="/profile">
      <Register />
    </PublicRoute>
  } 
/>
```

#### Comportamiento
- ✅ Permite acceso sin autenticación
- ✅ Opcionalmente redirige usuarios autenticados (útil para login/register)
- ✅ Ideal para páginas de verificación pública de certificados
- ✅ Mantiene la ruta de origen para redirección correcta

---

## Ejemplos de Uso en App.tsx

### Rutas Públicas (Sin Autenticación Requerida)
```tsx
// Página de verificación pública - como certificado.minedu.gob.pe
<Route 
  path="/" 
  element={
    <PublicRoute>
      <VerifyCertificatePage />
    </PublicRoute>
  } 
/>

// Páginas de autenticación - redirigen si ya está logueado
<Route 
  path="/login" 
  element={
    <PublicRoute redirectIfAuthenticated>
      <Login />
    </PublicRoute>
  } 
/>
```

### Rutas Protegidas (Autenticación Requerida)
```tsx
// Ruta básica protegida
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  } 
/>

// Ruta con roles específicos
<Route 
  path="/users" 
  element={
    <ProtectedRoute requiredRoles={['ADMIN', 'SUPERADMIN']}>
      <UsersPage />
    </ProtectedRoute>
  } 
/>

// Ruta con permisos específicos
<Route 
  path="/settings" 
  element={
    <ProtectedRoute requiredPermissions={['settings.edit']}>
      <SettingsPage />
    </ProtectedRoute>
  } 
/>
```

---

## Flujo de Usuario

### Usuario No Autenticado
1. Accede a `/` → Ve página de verificación pública ✅
2. Intenta acceder a `/dashboard` → Redirigido a `/login` 🔒
3. Hace login exitoso → Redirigido a `/dashboard` ✅
4. Intenta acceder a `/login` nuevamente → Redirigido a `/dashboard` ✅

### Usuario Autenticado (Sin Rol Admin)
1. Accede a `/` → Ve página de verificación pública ✅
2. Accede a `/dashboard` → Ve dashboard ✅
3. Intenta acceder a `/users` → Redirigido a `/dashboard` con mensaje de error ❌
4. Cierra sesión → Redirigido a `/login` 🔓

### Usuario Autenticado (Con Rol Admin)
1. Accede a cualquier ruta protegida → Acceso permitido ✅
2. Accede a rutas con roles requeridos → Verificación de roles ✅

---

## Integración con AuthStore

Los componentes utilizan el `useAuthStore` de Zustand:

```typescript
const { isAuthenticated, user } = useAuthStore();

// Verifica autenticación
if (!isAuthenticated || !user) {
  // Redirigir a login
}

// Verifica roles
if (user.roles?.includes('ADMIN')) {
  // Acceso permitido
}

// Verifica permisos
if (user.permisos?.includes('certificates.edit')) {
  // Acceso permitido
}
```

---

## Mensajes de Error

Los componentes pasan información de error en el state de navegación:

```typescript
// En el componente de destino
const location = useLocation();
const error = location.state?.error;
const requiredRoles = location.state?.requiredRoles;

if (error) {
  toast.error(error);
}
```

---

## Casos de Uso Reales

### Sistema de Certificados Educativos (Similar a MINEDU)

#### Usuarios Públicos (Sin Login)
- ✅ Verificar autenticidad de certificados
- ✅ Buscar certificados por código
- ✅ Ver información pública

#### Personal Administrativo (Con Login)
- ✅ Gestionar estudiantes
- ✅ Emitir certificados
- ✅ Ver reportes

#### Administradores (Con Login + Rol Admin)
- ✅ Gestionar usuarios
- ✅ Configurar sistema
- ✅ Acceso completo

---

## Mejores Prácticas

1. **Usa PublicRoute para:**
   - Páginas de verificación pública
   - Landing pages
   - Páginas de autenticación (con `redirectIfAuthenticated`)

2. **Usa ProtectedRoute para:**
   - Dashboard y páginas administrativas
   - Formularios de edición
   - Datos sensibles

3. **Especifica roles cuando:**
   - Solo ciertos usuarios deben acceder
   - Ejemplo: páginas de administración

4. **Especifica permisos cuando:**
   - Necesitas control granular
   - Ejemplo: editar vs ver

5. **Combina roles y permisos:**
   ```tsx
   <ProtectedRoute 
     requiredRoles={['ADMIN']} 
     requiredPermissions={['users.delete']}
   >
     <DeleteUserPage />
   </ProtectedRoute>
   ```
