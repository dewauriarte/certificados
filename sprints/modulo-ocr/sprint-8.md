# Sprint 8: Gestión de Actas y Workflow

## Backend

### Repository
- [ ] Completar métodos en `acta.repository.ts`
- [ ] findAll con filtros
- [ ] findById
- [ ] findByNumero
- [ ] Búsqueda por año/grado/sección

### Controller
- [ ] GET `/api/actas` (lista con filtros)
- [ ] GET `/api/actas/:id`
- [ ] DELETE `/api/actas/:id`
- [ ] GET `/api/actas/:id/history`

### Estados del Workflow
- [ ] SUBIDO
- [ ] PROCESANDO
- [ ] PROCESADO
- [ ] EN_REVISION
- [ ] VALIDADO
- [ ] EXPORTADO
- [ ] INGRESADO

---

## Frontend

### Componentes
- [ ] `src/components/actas/ActasList.tsx`
- [ ] `src/components/actas/ActaCard.tsx`
- [ ] `src/components/actas/ActaFilters.tsx`
- [ ] `src/components/actas/ActaTimeline.tsx`

### Páginas
- [ ] `src/pages/actas/ActasListPage.tsx`
- [ ] `src/pages/actas/ActaDetailPage.tsx`

### Features
- [ ] Lista de actas procesadas
- [ ] Filtros (año, grado, estado)
- [ ] Búsqueda por número
- [ ] Timeline del workflow
- [ ] Opciones: reprocessar, eliminar

---

## Testing

### Backend
- [ ] Test CRUD de actas
- [ ] Test filtros
- [ ] Test cambio de estados

### Frontend
- [ ] Test ActasList
- [ ] Test filtros

---

## Verificación
- [ ] Lista de actas funciona
- [ ] Filtros funcionan
- [ ] Timeline se muestra
- [ ] Estados cambian correctamente
- [ ] Tests pasan
