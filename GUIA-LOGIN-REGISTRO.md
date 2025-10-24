# 🔐 Guía de Login y Registro - ACTUALIZADA

## ✅ Problema Resuelto: Validaciones Estrictas

### Cambios Aplicados

1. **Validación de Contraseña Simplificada** ✅
   - Antes: Requería carácter especial obligatorio
   - Ahora: Carácter especial es opcional en desarrollo
   - Backend reiniciado con nuevas validaciones

2. **Frontend Actualizado** ✅
   - Mensaje de ayuda actualizado en formulario de registro
   - Validación sincronizada con backend

---

## 🔑 Contraseñas Válidas

### Para DESARROLLO (actual):
- ✅ `Demo1234` - 8 caracteres, mayúscula, minúscula, número
- ✅ `Test1234` - 8 caracteres, mayúscula, minúscula, número
- ✅ `Admin123` - 8 caracteres, mayúscula, minúscula, número

### Para PRODUCCIÓN (futuro):
- ✅ `Demo1234!` - Con carácter especial
- ✅ `Test123@` - Con carácter especial
- ✅ `TestPass123!` - Con carácter especial

---

## 👤 Usuarios de Prueba Disponibles

### Usuario 1 (ya creado):
```
Username: testuser
Email: test@example.com
Password: TestPass123!
```

### Usuario 2 (nuevo - contraseña simple):
```
Username: demo
Email: demo@example.com
Password: Demo1234
```

---

## 🚀 Cómo Probar Ahora

### Paso 1: Limpiar Storage
1. Ve a: http://localhost:5173/debug
2. Haz clic en "🧹 Limpiar Todo y Ir a Login"

### Paso 2: Registrar Nuevo Usuario
1. Ve a: http://localhost:5173/register
2. Llena el formulario:
   ```
   Username: miusuario
   Email: miusuario@example.com
   Password: Mipass123
   Confirmar Password: Mipass123
   ```
3. Haz clic en "Crear Cuenta"

### Paso 3: Login
1. Ve a: http://localhost:5173/login
2. Ingresa:
   ```
   Username: miusuario
   Password: Mipass123
   ```
3. Haz clic en "Iniciar Sesión"

---

## 📋 Requisitos de Contraseña

### ✅ OBLIGATORIOS:
- Mínimo 8 caracteres
- Al menos una letra mayúscula (A-Z)
- Al menos una letra minúscula (a-z)
- Al menos un número (0-9)

### ⚠️ OPCIONAL (en desarrollo):
- Carácter especial (!@#$%^&*(),.?":{}|<>)

---

## 🐛 Solución a Errores Comunes

### Error 401 (Unauthorized) en Login
- **Causa**: Usuario o contraseña incorrectos
- **Solución**: Verifica que el usuario exista y la contraseña sea correcta

### Error 400 (Bad Request) en Register
- **Causa**: Datos no válidos (antes era por falta de carácter especial)
- **Solución**: 
  1. Verifica que la contraseña tenga al menos 8 caracteres
  2. Incluye mayúscula, minúscula y número
  3. El username solo puede tener letras, números y guiones bajos
  4. El email debe ser válido

### Página en Blanco
- **Solución**: Ve a http://localhost:5173/debug y limpia el storage

---

## 🔍 URLs Importantes

| URL | Descripción |
|-----|-------------|
| http://localhost:5173/register | Registro de usuarios ✅ |
| http://localhost:5173/login | Login ✅ |
| http://localhost:5173/debug | Depuración 🔍 |
| http://localhost:4000/health | Backend health check ✅ |

---

## 📝 Archivos Modificados

✅ `backend/src/routes/auth.routes.ts` - Validación flexible
✅ `frontend/src/schemas/auth.schemas.ts` - Sin carácter especial obligatorio  
✅ `frontend/src/components/signup-form.tsx` - Mensaje actualizado

---

## 🧪 Scripts de Prueba

### Probar Registro (PowerShell):
```powershell
cd c:\certificados
powershell -ExecutionPolicy Bypass -File test-register-simple.ps1
```

### Probar Login (PowerShell):
```powershell
cd c:\certificados
powershell -ExecutionPolicy Bypass -File test-login-simple.ps1
```

---

## ⚡ Estado del Sistema

✅ **Frontend**: http://localhost:5173 - Corriendo  
✅ **Backend**: http://localhost:4000 - Reiniciado con nuevas validaciones  
✅ **Validaciones**: Sincronizadas frontend/backend  
✅ **Contraseñas Simples**: Permitidas en desarrollo  

---

## 💡 Recomendaciones

1. **Usa contraseñas simples para desarrollo**:
   - `Demo1234`, `Test1234`, `Admin123`

2. **Para producción, usa contraseñas fuertes**:
   - `Demo1234!`, `Test123@`, `SecurePass123#`

3. **Si tienes problemas**:
   - Limpia el storage en `/debug`
   - Verifica la consola del navegador (F12)
   - Revisa que backend esté corriendo

---

**Fecha**: 23 de Octubre 2025  
**Estado**: ✅ Validaciones corregidas y sincronizadas  
**Próximos pasos**: Probar registro y login con contraseñas simples
