# Sprint 8: Módulo de Búsquedas Avanzadas y Exportación

## Backend

### Repositories
- [ ] Extensiones a repositories existentes para búsquedas complejas

### Services
- [ ] Crear `src/services/busqueda.service.ts`
  - [ ] Búsqueda global por texto
  - [ ] Búsqueda por múltiples criterios
  - [ ] Búsqueda por rango de fechas
  - [ ] Búsqueda por certificados históricos (1985-2013)
- [ ] Crear `src/services/exportacion.service.ts`
  - [ ] Exportar a Excel
  - [ ] Exportar a PDF
  - [ ] Exportar a CSV
  - [ ] Generar reportes personalizados

### Controllers
- [ ] `src/controllers/busqueda.controller.ts`
- [ ] GET `/api/busqueda/global` (búsqueda en todas las entidades)
- [ ] POST `/api/busqueda/avanzada` (con filtros complejos)
- [ ] GET `/api/busqueda/certificados-historicos` (1985-2013)
- [ ] `src/controllers/exportacion.controller.ts`
- [ ] POST `/api/exportar/estudiantes`
- [ ] POST `/api/exportar/certificados`
- [ ] POST `/api/exportar/solicitudes`
- [ ] POST `/api/exportar/reporte-personalizado`

### Routes
- [ ] `src/routes/busqueda.routes.ts`
- [ ] `src/routes/exportacion.routes.ts`

### Funcionalidades de Búsqueda
- [ ] Búsqueda por DNI parcial
- [ ] Búsqueda por apellidos
- [ ] Búsqueda por año de egreso
- [ ] Búsqueda por grado
- [ ] Búsqueda por período histórico
- [ ] Autocompletado inteligente
- [ ] Sugerencias de búsqueda
- [ ] Historial de búsquedas

---

## Frontend

### Types
- [ ] `src/types/busqueda.types.ts`
- [ ] `src/types/exportacion.types.ts`

### Services
- [ ] `src/services/busqueda.service.ts`
- [ ] `src/services/exportacion.service.ts`

### Hooks
- [ ] `src/hooks/useBusquedaAvanzada.ts`
- [ ] `src/hooks/useExportacion.ts`

### Componentes
- [ ] `src/components/busqueda/BusquedaGlobal.tsx`
- [ ] `src/components/busqueda/FiltrosAvanzados.tsx`
- [ ] `src/components/busqueda/ResultadosBusqueda.tsx`
- [ ] `src/components/busqueda/HistorialBusquedas.tsx`
- [ ] `src/components/exportacion/ExportarModal.tsx`
- [ ] `src/components/exportacion/ConfiguracionExportacion.tsx`

### Páginas
- [ ] `src/pages/busqueda/BusquedaAvanzadaPage.tsx`
- [ ] `src/pages/exportacion/ExportacionPage.tsx`

### Features
- [ ] Búsqueda global con resultados agrupados
- [ ] Filtros dinámicos por entidad
- [ ] Exportación masiva con selección
- [ ] Programación de exportaciones
- [ ] Templates de reportes guardados
- [ ] Vista previa antes de exportar
- [ ] Optimización para grandes volúmenes de datos

---

## Testing

### Backend
- [ ] Test búsqueda global
- [ ] Test filtros complejos
- [ ] Test exportación a diferentes formatos
- [ ] Test performance con grandes volúmenes

### Frontend
- [ ] Test BusquedaGlobal
- [ ] Test FiltrosAvanzados
- [ ] Test ExportarModal

---

## Verificación
- [ ] Búsqueda global funciona en todas las entidades
- [ ] Filtros avanzados funcionan correctamente
- [ ] Exportación genera archivos válidos
- [ ] Performance aceptable con grandes volúmenes
- [ ] Búsquedas históricas (1985-2013) funcionan
- [ ] Tests pasan
