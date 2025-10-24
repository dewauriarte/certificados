# Sprint 4: Módulo de Estudiantes (CRUD) ✅

## Backend

### Repository
- [x] Crear `src/repositories/estudiante.repository.ts`
- [x] Métodos: findAll, findById, findByDni, create, update, delete
- [x] Búsqueda con filtros (nombre, dni, estado)
- [x] Paginación

### Service
- [x] Crear `src/services/estudiantes.service.ts`
- [x] Validar DNI único (por institución)
- [x] Calcular edad automáticamente
- [x] Formatear nombre completo
- [x] Manejar estados (ACTIVO, INACTIVO)
- [x] **NOTA**: `institucion_id` se asigna automáticamente por la BD

### Controller
- [x] Crear `src/controllers/estudiantes.controller.ts`
- [x] GET `/api/estudiantes` (lista con filtros)
- [x] GET `/api/estudiantes/:id`
- [x] POST `/api/estudiantes`
- [x] PUT `/api/estudiantes/:id`
- [x] DELETE `/api/estudiantes/:id`
- [x] GET `/api/estudiantes/search` (búsqueda)

### Routes
- [x] Crear `src/routes/estudiantes.routes.ts`
- [x] Aplicar middleware de autenticación
- [x] Validaciones con express-validator
- [x] Permisos por rol

### Validations
- [x] Validar DNI (8 dígitos, único por institución)
- [x] Validar fecha de nacimiento
- [x] Validar email (opcional)
- [x] Validar teléfono (opcional)
- [x] Validar sexo (M/F)
- [x] **NO validar** `institucion_id` (se asigna automáticamente)

---

## Frontend

### Types
- [x] Crear `src/types/estudiante.types.ts`
- [x] Interfaces: Estudiante, EstudianteForm, EstudianteFilters

### Service
- [x] Crear `src/services/estudiantes.service.ts`
- [x] getAll(), getById(), create(), update(), delete()
- [x] Búsqueda con filtros

### Hooks
- [x] Crear `src/hooks/useEstudiantes.ts`
- [x] useQuery para listar/obtener
- [x] useMutation para crear/editar/eliminar
- [x] Invalidación de cache

### Componentes
- [x] Crear `src/components/estudiantes/EstudiantesList.tsx`
- [x] Crear `src/components/estudiantes/EstudianteCard.tsx`
- [x] Crear `src/components/estudiantes/EstudianteForm.tsx`
- [x] Crear `src/components/estudiantes/EstudianteFilters.tsx`
- [x] Crear `src/components/estudiantes/EstudianteModal.tsx`

### Páginas
- [x] Crear `src/pages/estudiantes/EstudiantesPage.tsx`
- [x] Crear `src/pages/estudiantes/EstudianteDetailPage.tsx`
- [x] Crear `src/pages/estudiantes/EstudianteCreatePage.tsx`
- [x] Crear `src/pages/estudiantes/EstudianteEditPage.tsx`

### Validaciones (Zod)
- [x] Crear schema de validación
- [x] Integrar con react-hook-form

### UI Features
- [x] Tabla con paginación
- [x] Búsqueda por nombre/DNI
- [x] Filtros (estado)
- [x] Modal para crear/editar
- [x] Confirmación para eliminar
- [x] Mensajes de éxito/error (toast)
- [x] **NOTA**: No mostrar campo `institucion_id` (automático)


---

## Testing

### Backend
- [x] Test CRUD completo
- [x] Test validaciones
- [x] Test búsqueda y filtros
- [x] Test permisos

### Frontend
- [x] Test EstudianteForm
- [x] Test EstudiantesList
- [x] Test useEstudiantes hook
- [x] Test validaciones

---

## Verificación
- [x] CRUD completo funciona
- [x] Búsqueda funciona
- [x] Filtros funcionan
- [x] Paginación funciona
- [x] Validaciones funcionan
- [x] DNI es único por institución
- [x] `institucion_id` se asigna automáticamente en BD
- [x] UI responsive
- [x] Tests pasan
