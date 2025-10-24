# 🔐 Credenciales de Prueba - Sistema de Certificados

## ✅ Problemas Solucionados

### 1. **Servidor duplicado en puerto 5175** ✅
   - Se detuvo el proceso incorrecto que estaba corriendo en puerto 5175
   - Ahora solo corre el servidor correcto en puerto 5173

### 2. **Configuración de entorno** ✅
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:4000`
   - Archivo `.env` configurado correctamente

### 3. **Servidor reiniciado** ✅
   - Frontend reiniciado para cargar variables de entorno
   - Backend funcionando correctamente

---

## 👤 Usuario de Prueba Creado

```
Username: testuser
Email: test@example.com
Password: TestPass123!
```

---

## 🧪 Pruebas Realizadas

### ✅ Backend API - Funcionando
- ✅ Registro de usuario exitoso
- ✅ Login de usuario exitoso
- ✅ Tokens generados correctamente

---

## 🚀 URLs del Sistema

- **Frontend (Login)**: http://localhost:5173/login
- **Frontend (Registro)**: http://localhost:5173/register
- **Frontend (Home)**: http://localhost:5173
- **Backend API**: http://localhost:4000
- **Backend Health**: http://localhost:4000/health

---

## 📝 Cómo Probar

1. **Accede al Login**: http://localhost:5173/login
2. **Usa las credenciales**:
   - Usuario: `testuser`
   - Contraseña: `TestPass123!`
3. **O registra un nuevo usuario**: http://localhost:5173/register
   - La contraseña debe tener: mayúscula, minúscula, número y carácter especial

---

## ⚙️ Comandos Útiles

### Iniciar Frontend
```bash
cd c:\certificados\frontend
npm run dev
```

### Iniciar Backend
```bash
cd c:\certificados\backend
npm run dev
```

### Verificar Puertos en Uso
```powershell
netstat -ano | findstr :5173
netstat -ano | findstr :4000
```

---

## 🐛 Debug Realizado

✅ Backend respondiendo correctamente en puerto 4000
✅ Frontend configurado en puerto 5173
✅ CORS configurado para desarrollo
✅ Variables de entorno cargadas
✅ Usuario de prueba creado y verificado
✅ Login/Register funcionando desde API

---

**Fecha**: 23 de Octubre 2025
**Estado**: ✅ Sistema funcionando correctamente
