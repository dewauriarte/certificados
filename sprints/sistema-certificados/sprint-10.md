# Sprint 10: Módulo de Notificaciones

## Backend

### Instalación
- [ ] Instalar: `nodemailer`, `@types/nodemailer`

### Repositories
- [ ] `src/repositories/notificacion.repository.ts`

### Services
- [ ] Crear `src/services/email.service.ts`
  - [ ] Configurar transporter SMTP
  - [ ] Enviar email
  - [ ] Templates HTML
- [ ] Crear `src/services/notificaciones.service.ts`
  - [ ] Crear notificación
  - [ ] Enviar notificación
  - [ ] Reintentar envío
  - [ ] Marcar como leída

### Controllers
- [ ] `src/controllers/notificaciones.controller.ts`
- [ ] GET `/api/notificaciones`
- [ ] GET `/api/notificaciones/pendientes`
- [ ] POST `/api/notificaciones/:id/reenviar`
- [ ] PUT `/api/notificaciones/:id/leer`

### Routes
- [ ] `src/routes/notificaciones.routes.ts`

### Cron Jobs
- [ ] Instalar: `node-cron`
- [ ] Job para enviar notificaciones pendientes
- [ ] Job para reintentar fallidas
- [ ] Limpiar sesiones expiradas

### Templates de Email
- [ ] Solicitud creada
- [ ] Pago validado
- [ ] Certificado generado
- [ ] Certificado listo para entrega
- [ ] Reset de contraseña
- [ ] Bienvenida

---

## Frontend

### Types
- [ ] `src/types/notificacion.types.ts`

### Services
- [ ] `src/services/notificaciones.service.ts`

### Hooks
- [ ] `src/hooks/useNotificaciones.ts`

### Componentes
- [ ] `src/components/notificaciones/NotificacionesList.tsx`
- [ ] `src/components/notificaciones/NotificacionCard.tsx`
- [ ] `src/components/notificaciones/NotificacionBadge.tsx`
- [ ] `src/components/notificaciones/NotificacionDropdown.tsx`

### Features
- [ ] Dropdown en header con notificaciones
- [ ] Badge con contador
- [ ] Marcar como leída al hacer clic
- [ ] Filtros (leídas, no leídas)
- [ ] Página de todas las notificaciones

---

## Testing

### Backend
- [ ] Test envío de email
- [ ] Test crear notificación
- [ ] Test reintentos
- [ ] Test templates

### Frontend
- [ ] Test NotificacionDropdown
- [ ] Test badge de contador

---

## Verificación
- [ ] Emails se envían correctamente
- [ ] Templates se renderizan
- [ ] Notificaciones aparecen en UI
- [ ] Reintentos funcionan
- [ ] Cron jobs corren
- [ ] Tests pasan
