# Sprint 5: Configuración Académica (Años, Grados, Áreas)

## Backend

### Repositories
- [x] `src/repositories/anioLectivo.repository.ts`
- [x] `src/repositories/grado.repository.ts`
- [x] `src/repositories/nivelEducativo.repository.ts`
- [x] `src/repositories/areaCurricular.repository.ts`
- [x] `src/repositories/curriculoGrado.repository.ts`

### Services
- [x] Crear `src/services/anioLectivo.service.ts`
- [x] Crear `src/services/grado.service.ts`
  - [x] Grados flexibles 
  - [x] Asociar con nivel educativo
- [x] Crear `src/services/areaCurricular.service.ts`
  - [x] Gestionar áreas curriculares
  - [x] Marcar competencias transversales
- [x] Crear `src/services/curriculoGrado.service.ts`
  - [x] Asignar áreas a grados por año
  - [x] Validar duplicados

### Controllers
- [x] `src/controllers/anioLectivo.controller.ts`
  - [x] GET `/api/anios-lectivos`
  - [x] GET `/api/anios-lectivos/:id`
  - [x] POST `/api/anios-lectivos`
  - [x] PUT `/api/anios-lectivos/:id`
  - [x] DELETE `/api/anios-lectivos/:id`
  - [x] PATCH `/api/anios-lectivos/:id/activar`
- [x] `src/controllers/grado.controller.ts`
  - [x] GET `/api/grados`
  - [x] GET `/api/grados/:id`
  - [x] POST `/api/grados`
  - [x] PUT `/api/grados/:id`
  - [x] DELETE `/api/grados/:id`
- [x] `src/controllers/areaCurricular.controller.ts`
  - [x] GET `/api/areas-curriculares`
  - [x] POST `/api/areas-curriculares`
  - [x] PUT `/api/areas-curriculares/:id`
  - [x] DELETE `/api/areas-curriculares/:id`
- [x] `src/controllers/curriculoGrado.controller.ts`
  - [x] GET `/api/curriculo/:gradoId/:anioId`
  - [x] POST `/api/curriculo/asignar`
  - [x] DELETE `/api/curriculo/:id`

### Routes
- [x] Crear `src/routes/anioLectivo.routes.ts`
- [x] Crear `src/routes/grado.routes.ts`
- [x] Crear `src/routes/areaCurricular.routes.ts`
- [x] Crear `src/routes/curriculoGrado.routes.ts`

---

## Frontend

### Types
- [x] `src/types/anioLectivo.types.ts`
- [x] `src/types/grado.types.ts`
- [x] `src/types/nivelEducativo.types.ts`
- [x] `src/types/areaCurricular.types.ts`
- [x] `src/types/curriculoGrado.types.ts`

### Services
- [x] `src/services/anioLectivo.service.ts`
- [x] `src/services/grado.service.ts`
- [x] `src/services/areaCurricular.service.ts`
- [x] `src/services/curriculoGrado.service.ts`

### Hooks
- [x] `src/hooks/useAniosLectivos.ts`
- [x] `src/hooks/useGrados.ts`
- [x] `src/hooks/useAreasCurriculares.ts`

### Componentes

#### Años Lectivos
- [x] `src/components/anios-lectivos/AnioLectivosList.tsx`
- [x] `src/components/anios-lectivos/AnioLectivoForm.tsx`
- [x] `src/components/anios-lectivos/AnioLectivoCard.tsx`
- [x] `src/components/anios-lectivos/AnioLectivoFilters.tsx`

#### Grados
- [x] `src/components/grados/GradosList.tsx`
- [x] `src/components/grados/GradoForm.tsx`
- [x] `src/components/grados/GradoCard.tsx`
- [x] `src/components/grados/GradoFilters.tsx`

#### Áreas Curriculares
- [x] `src/components/areas/AreaCurricularList.tsx`
- [x] `src/components/areas/AreaCurricularForm.tsx`
- [x] `src/components/areas/AreaCurricularCard.tsx`
- [x] `src/components/areas/AreaCurricularFilters.tsx`

#### Currículo
- [x] `src/components/curriculo/CurriculoGradoTable.tsx`
- [x] `src/components/curriculo/AsignarAreasModal.tsx`

### Páginas
- [x] `src/pages/configuracion/AniosLectivosPage.tsx`
- [x] `src/pages/configuracion/GradosPage.tsx`
- [x] `src/pages/configuracion/AreasCurricularesPage.tsx`
- [x] `src/pages/configuracion/CurriculoPage.tsx`

### Features
- [ ] CRUD de años lectivos
- [ ] Marcar año activo (solo uno)
- [ ] CRUD de grados (1-10, flexible)
- [ ] Asociar grados con niveles
- [ ] CRUD de áreas curriculares
- [ ] Marcar competencias transversales
- [ ] Asignar áreas a grados por año
- [ ] Vista de currículo completo
- [ ] **NOTA**: `institucion_id` se asigna automáticamente

---

## Testing

### Backend
- [x] Test crear año lectivo
- [x] Test validar un solo año activo
- [x] Test crear grados
- [x] Test crear áreas curriculares
- [x] Test asignar áreas a grados
- [x] Test validar duplicados

### Frontend
- [ ] Test AnioLectivoForm
- [ ] Test GradoForm
- [ ] Test AreaCurricularForm
- [ ] Test AsignarAreasModal

---

## Verificación
- [ ] CRUD de años lectivos funciona
- [ ] Solo un año activo a la vez
- [ ] CRUD de grados funciona (1-10)
- [ ] CRUD de áreas curriculares funciona
- [ ] Asignación de currículo funciona
- [ ] Validaciones funcionan
- [ ] `institucion_id` se asigna automáticamente
- [ ] Tests pasan
