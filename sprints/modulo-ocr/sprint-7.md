# Sprint 7: Ingesta de Datos a BD Principal

## Backend

### Service de Ingesta
- [ ] Crear `src/services/data-ingestion.service.ts`
- [ ] Método `ingestActaData()`
- [ ] Validar estudiantes (DNI existe o crear)
- [ ] Validar matrículas (año + grado)
- [ ] Validar áreas curriculares
- [ ] Validar periodo
- [ ] Insertar/actualizar notas en tabla Nota
- [ ] Manejo de transacciones

### Validación Pre-Ingesta
- [ ] Verificar que todos los datos estén validados
- [ ] Verificar que no haya duplicados
- [ ] Verificar consistencia de datos

### Controller
- [ ] POST `/api/actas/:id/ingest`
- [ ] Verificar datos completos
- [ ] Ejecutar ingesta
- [ ] Actualizar ActaFisica (marcar como procesada)
- [ ] Retornar resumen (insertados, actualizados, errores)

### Rollback
- [ ] Manejo de errores con rollback
- [ ] Log de errores detallado
- [ ] Recuperación de estado anterior

---

## Frontend

### Componentes
- [ ] `src/components/actas/IngestDialog.tsx`
- [ ] `src/components/actas/IngestSummary.tsx`
- [ ] `src/components/actas/ValidationPanel.tsx`

### Páginas
- [ ] `src/pages/actas/ActaConfirm.tsx`

### Features
- [ ] Validación final antes de ingerir
- [ ] Lista de cambios a realizar
- [ ] Confirmación con resumen
- [ ] Progress durante ingesta
- [ ] Resumen de resultados
- [ ] Manejo de errores

---

## Testing

### Backend
- [ ] Test ingesta completa
- [ ] Test rollback en error
- [ ] Test validaciones
- [ ] Test transacciones

### Frontend
- [ ] Test IngestDialog
- [ ] Test ValidationPanel

---

## Verificación
- [ ] Datos se insertan en BD correctamente
- [ ] Transacciones funcionan
- [ ] Rollback funciona
- [ ] Validaciones pre-ingesta funcionan
- [ ] Resumen se muestra
- [ ] Tests pasan
