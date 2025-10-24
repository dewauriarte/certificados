# Sprint 6: Exportación a Excel

## Backend

### Instalación
- [ ] Instalar: `exceljs`

### Excel Generator Service
- [ ] Crear `src/services/excel-generator.service.ts`
- [ ] Método `generateActaExcel()`
- [ ] Crear workbook con formato estándar
- [ ] Agregar encabezado (institución, año, grado)
- [ ] Crear tabla de estudiantes y notas
- [ ] Aplicar estilos y bordes
- [ ] Calcular promedios
- [ ] Agregar situación final

### Storage Service
- [ ] Crear `src/services/storage.service.ts`
- [ ] Guardar Excel en `exports/`
- [ ] Opcional: Subir a S3/GCS
- [ ] Generar URL de descarga

### Controller
- [ ] Actualizar `src/controllers/export.controller.ts`
- [ ] POST `/api/actas/:id/export-excel`
- [ ] Generar Excel
- [ ] Guardar archivo
- [ ] Actualizar BD (urlExcelExportado, fechaExportacionExcel)
- [ ] Retornar URL de descarga

### Routes
- [ ] `src/routes/export.routes.ts`

---

## Frontend

### Componentes
- [ ] `src/components/actas/ExportDialog.tsx`
- [ ] `src/components/actas/ExportProgress.tsx`
- [ ] `src/components/actas/DownloadButton.tsx`

### Páginas
- [ ] `src/pages/actas/ActaExport.tsx`

### Features
- [ ] Botón "Exportar a Excel"
- [ ] Modal de confirmación
- [ ] Progress durante generación
- [ ] Botón de descarga
- [ ] Previsualización de estructura (opcional)

---

## Testing

### Backend
- [ ] Test generación de Excel
- [ ] Test formato correcto
- [ ] Test cálculos de promedios

### Frontend
- [ ] Test ExportDialog
- [ ] Test descarga

---

## Verificación
- [ ] Excel se genera correctamente
- [ ] Formato es legible
- [ ] Datos coinciden
- [ ] Promedios calculados
- [ ] Descarga funciona
- [ ] Tests pasan
