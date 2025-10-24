# Sprint 3: Upload y Procesamiento de PDFs

## Backend

### Instalación
- [ ] Instalar: `multer`, `@types/multer`
- [ ] Instalar: `pdfjs-dist`, `canvas`
- [ ] Instalar: `sharp`

### Upload Middleware
- [ ] Crear `src/middleware/upload.middleware.ts`
- [ ] Configurar multer para PDFs
- [ ] Validar tipo de archivo (PDF)
- [ ] Validar tamaño máximo (20MB)
- [ ] Guardar en carpeta `uploads/`

### PDF Service
- [ ] Crear `src/services/pdf-processor.service.ts`
- [ ] Método `extractPagesAsImages()`
- [ ] Convertir cada página del PDF a imagen PNG
- [ ] Guardar imágenes temporales en `temp/`

### Image Optimizer Service
- [ ] Crear `src/services/image-optimizer.service.ts`
- [ ] **Binarización**: Convertir a blanco y negro
- [ ] **Deskewing**: Corrección de inclinación
- [ ] **Reducción de ruido**: Eliminar pixeles aislados
- [ ] **Normalización de contraste**: Mejorar claridad
- [ ] Redimensionar si es necesario (mantener calidad)

### Controller
- [ ] `src/controllers/upload.controller.ts`
- [ ] POST `/api/upload/acta`
- [ ] Recibir PDF
- [ ] Extraer páginas como imágenes
- [ ] Aplicar optimizaciones
- [ ] Retornar array de imágenes procesadas

### Routes
- [ ] `src/routes/upload.routes.ts`

---

## Frontend

### Types
- [ ] `src/types/acta.types.ts`

### Service
- [ ] `src/services/actas.service.ts`
- [ ] Método `uploadActa()`

### Hooks
- [ ] `src/hooks/useUpload.ts`
- [ ] Progress tracking

### Componentes
- [ ] `src/components/actas/FileUploader.tsx` (react-dropzone)
- [ ] `src/components/actas/UploadProgress.tsx`
- [ ] `src/components/actas/PDFPreview.tsx`

### Páginas
- [ ] `src/pages/actas/ActaUpload.tsx`

### Features
- [ ] Drag & drop de PDF
- [ ] Validación client-side
- [ ] Progress bar
- [ ] Preview de páginas extraídas

---

## Testing

### Backend
- [ ] Test upload de PDF válido
- [ ] Test validación de tipo
- [ ] Test extracción de páginas
- [ ] Test optimización de imágenes

### Frontend
- [ ] Test FileUploader
- [ ] Test validación

---

## Verificación
- [ ] Upload funciona
- [ ] PDF se convierte a imágenes
- [ ] Optimizaciones aplicadas (binarización, deskewing)
- [ ] Preview funciona
- [ ] Tests pasan
