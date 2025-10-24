# Sprint 5: Tabla Editable y Corrección Manual

## Backend

### Endpoints de Actualización
- [ ] PUT `/api/actas/:id/data`
- [ ] Actualizar `datosExtraidosJSON`
- [ ] Marcar campos como verificados
- [ ] Registrar quién editó

---

## Frontend

### Instalación
- [ ] Ya instalado: `@tanstack/react-table`
- [ ] Instalar: `react-contenteditable`

### Hooks
- [ ] Crear `src/hooks/useEditableTable.ts`
- [ ] Manejo de edición inline
- [ ] Guardar cambios

### Componentes Tabla
- [ ] `src/components/actas/EditableDataTable.tsx` (TanStack Table)
- [ ] `src/components/actas/EditableCell.tsx`
- [ ] `src/components/actas/StudentRow.tsx`
- [ ] `src/components/actas/GradeCell.tsx` (editable)
- [ ] `src/components/actas/ValidationBadge.tsx`

### Split View
- [ ] `src/components/actas/SplitView.tsx`
- [ ] Panel izquierdo: Imagen del acta
- [ ] Panel derecho: Tabla editable
- [ ] Zoom y pan en imagen (react-zoom-pan-pinch)

### Comparación
- [ ] `src/components/actas/DataComparison.tsx`
- [ ] Comparar dato original vs editado
- [ ] Resaltar diferencias (react-diff-viewer)

### Validación Manual
- [ ] Checkbox por estudiante: "Verificado"
- [ ] Botón: "Marcar todo como verificado"
- [ ] Validación de DNI en tiempo real
- [ ] Autocompletar nombres existentes

### Páginas
- [ ] `src/pages/actas/ActaPreview.tsx`

### Features
- [ ] Edición inline de celdas
- [ ] Tab/Enter para navegar entre celdas
- [ ] Guardar cambios automáticamente (debounce)
- [ ] Indicador de campos editados
- [ ] Deshacer cambios
- [ ] Ver imagen y tabla simultáneamente

---

## Testing

### Backend
- [ ] Test actualización de datos

### Frontend
- [ ] Test EditableCell
- [ ] Test EditableDataTable
- [ ] Test validaciones inline

---

## Verificación
- [ ] Tabla editable funciona
- [ ] Edición inline fluida
- [ ] Navegación con teclado funciona
- [ ] Cambios se guardan
- [ ] Split view funciona
- [ ] Zoom en imagen funciona
- [ ] Tests pasan
