# Sprint 12: Seguridad y Logging

## Backend

### Instalación
- [ ] Instalar: `winston`, `express-rate-limit`, `express-validator`
- [ ] Instalar: `helmet`, `cors`

### Logging
- [ ] Crear `src/utils/logger.ts`
- [ ] Configurar winston
- [ ] Logs por nivel (error, warn, info, debug)
- [ ] Logs en archivos rotativos
- [ ] Logs de requests HTTP

### Middleware de Seguridad
- [ ] Rate limiting en auth (5 req/min)
- [ ] Rate limiting global (100 req/min)
- [ ] Sanitización de inputs
- [ ] Validación estricta de datos
- [ ] Headers de seguridad con helmet

### Auditoría (Tabla `auditoria`)
- [ ] `src/repositories/auditoria.repository.ts`
- [ ] `src/services/auditoria.service.ts`
- [ ] Middleware de auditoría
- [ ] Registrar todas las operaciones críticas:
  - [ ] CREATE: Creación de registros
  - [ ] UPDATE: Actualización de datos
  - [ ] DELETE: Eliminación de registros
  - [ ] LOGIN: Inicios de sesión
  - [ ] LOGOUT: Cierres de sesión
  - [ ] EXPORT: Exportación de datos
- [ ] Guardar en cada registro:
  - [ ] Entidad afectada (tabla)
  - [ ] ID del registro afectado
  - [ ] Acción realizada
  - [ ] Datos anteriores (JSON)
  - [ ] Datos nuevos (JSON)
  - [ ] Usuario que realizó la acción
  - [ ] IP del cliente
  - [ ] User Agent
  - [ ] Fecha y hora
- [ ] Endpoints de consulta:
  - [ ] GET `/api/auditoria` (lista con filtros)
  - [ ] GET `/api/auditoria/usuario/:id`
  - [ ] GET `/api/auditoria/entidad/:entidad/:id`

### Error Handling
- [ ] Middleware global de errores
- [ ] Errores customizados
- [ ] Manejo de errores async
- [ ] Logging de errores

---

## Frontend

### Error Handling
- [ ] Error boundary global
- [ ] Manejo de errores de API
- [ ] Mensajes de error user-friendly
- [ ] Logging de errores en consola

### Validación Client-Side
- [ ] Validación en todos los forms
- [ ] Sanitización de inputs
- [ ] Prevención de XSS

---

## Testing

### Backend
- [ ] Test rate limiting
- [ ] Test validaciones
- [ ] Test error handling
- [ ] Test auditoría

### Frontend
- [ ] Test error boundary
- [ ] Test validaciones

---

## Verificación
- [ ] Rate limiting funciona
- [ ] Logs se generan correctamente
- [ ] Auditoría registra operaciones
- [ ] Errores se manejan bien
- [ ] Headers de seguridad presentes
- [ ] Tests pasan
