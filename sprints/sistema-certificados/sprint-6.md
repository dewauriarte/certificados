# Sprint 6: Módulo de Solicitudes y Trámites

## Backend

### Repositories
- [ ] `src/repositories/solicitud.repository.ts`
- [ ] `src/repositories/tipoSolicitud.repository.ts`
- [ ] `src/repositories/solicitudHistorial.repository.ts`

### Services
- [ ] Crear `src/services/solicitud.service.ts`
  - [ ] Generar número de expediente automático
  - [ ] Gestionar estados (REGISTRADA, VALIDANDO_PAGO, EN_PROCESO, etc.)
  - [ ] Validar transiciones de estado
  - [ ] Calcular prioridad
  - [ ] Registrar historial de cambios
- [ ] Crear `src/services/tipoSolicitud.service.ts`
  - [ ] Gestionar tipos de solicitud
  - [ ] Configurar si requiere pago
  - [ ] Definir montos base
  - [ ] Tiempo de entrega estimado

### Controllers
- [ ] `src/controllers/solicitud.controller.ts`
  - [ ] GET `/api/solicitudes`
  - [ ] GET `/api/solicitudes/:id`
  - [ ] POST `/api/solicitudes`
  - [ ] PUT `/api/solicitudes/:id`
  - [ ] PATCH `/api/solicitudes/:id/estado`
  - [ ] GET `/api/solicitudes/estudiante/:id`
  - [ ] GET `/api/solicitudes/:id/historial`
- [ ] `src/controllers/tipoSolicitud.controller.ts`
  - [ ] GET `/api/tipos-solicitud`
  - [ ] POST `/api/tipos-solicitud`
  - [ ] PUT `/api/tipos-solicitud/:id`
  - [ ] DELETE `/api/tipos-solicitud/:id`

### Routes
- [ ] Crear `src/routes/solicitud.routes.ts`
- [ ] Crear `src/routes/tipoSolicitud.routes.ts`

### Estados de Solicitud
```
REGISTRADA → VALIDANDO_PAGO → EN_PROCESO → 
GENERANDO_CERTIFICADO → FIRMANDO → 
LISTO_PARA_ENTREGA → ENTREGADO

Alternativos: RECHAZADO, CANCELADO
```

---

## Frontend

### Types
- [ ] `src/types/solicitud.types.ts`
- [ ] `src/types/tipoSolicitud.types.ts`
- [ ] `src/types/solicitudHistorial.types.ts`

### Services
- [ ] `src/services/solicitud.service.ts`
- [ ] `src/services/tipoSolicitud.service.ts`

### Hooks
- [ ] `src/hooks/useSolicitudes.ts`
- [ ] `src/hooks/useTiposSolicitud.ts`

### Componentes

#### Solicitudes
- [ ] `src/components/solicitudes/SolicitudList.tsx`
- [ ] `src/components/solicitudes/SolicitudForm.tsx`
- [ ] `src/components/solicitudes/SolicitudCard.tsx`
- [ ] `src/components/solicitudes/EstadoSolicitudBadge.tsx`
- [ ] `src/components/solicitudes/TimelineSolicitud.tsx`
- [ ] `src/components/solicitudes/FiltrosSolicitud.tsx`
- [ ] `src/components/solicitudes/CambiarEstadoModal.tsx`

#### Tipos de Solicitud
- [ ] `src/components/tipos-solicitud/TipoSolicitudList.tsx`
- [ ] `src/components/tipos-solicitud/TipoSolicitudForm.tsx`

### Páginas
- [ ] `src/pages/solicitudes/SolicitudesPage.tsx`
- [ ] `src/pages/solicitudes/SolicitudDetailPage.tsx`
- [ ] `src/pages/solicitudes/SolicitudCreatePage.tsx`
- [ ] `src/pages/configuracion/TiposSolicitudPage.tsx`

### Features
- [ ] CRUD de solicitudes
- [ ] Búsqueda por número de expediente
- [ ] Filtros por estado, prioridad, fecha
- [ ] Timeline de estados
- [ ] Historial de cambios
- [ ] Cambio de estado con validaciones
- [ ] Vista de solicitudes por estudiante
- [ ] Gestión de tipos de solicitud
- [ ] Modalidad de entrega (presencial/envío)
- [ ] Número de seguimiento
- [ ] **NOTA**: `institucion_id` se asigna automáticamente

---

## Testing

### Backend
- [ ] Test crear solicitud
- [ ] Test generar número expediente
- [ ] Test cambiar estado
- [ ] Test validar transiciones
- [ ] Test registrar historial
- [ ] Test tipos de solicitud

### Frontend
- [ ] Test SolicitudForm
- [ ] Test TimelineSolicitud
- [ ] Test CambiarEstadoModal
- [ ] Test filtros

---

## Verificación
- [ ] CRUD de solicitudes funciona
- [ ] Número de expediente se genera automáticamente
- [ ] Estados cambian correctamente
- [ ] Transiciones se validan
- [ ] Historial se registra
- [ ] Timeline se muestra correctamente
- [ ] Filtros funcionan
- [ ] CRUD de tipos de solicitud funciona
- [ ] `institucion_id` se asigna automáticamente
- [ ] Tests pasan
