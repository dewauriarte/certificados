# Sprints - Módulo OCR

## Planificación de Desarrollo

### Sprint 1: Setup e Inicialización
- Instalación backend/frontend
- Estructura de carpetas
- Configuración TypeScript, Vite, Express
- Testing básico

### Sprint 2: Base de Datos y Prisma
- Conexión a BD compartida
- Configuración Prisma
- Repositories para ActaFisica

### Sprint 3: Upload y Procesamiento de PDFs
- Upload con multer
- Extracción de páginas (pdfjs-dist)
- Optimización de imágenes (sharp)
- **Técnicas**: Binarización, Deskewing, Reducción de ruido, Normalización de contraste

### Sprint 4: Integración con Gemini AI (OCR)
- Configuración Gemini 2.5 Pro (OpenRouter o API oficial)
- **Ingeniería de prompts** con System Instructions
- **Few-Shot Learning** con ejemplos
- **Arquitectura CNN-RNN-LSTM+CTC** (manejo de Gemini internamente)
- Extracción de datos estructurados (JSON)
- Parsing y validación de respuestas

### Sprint 5: Tabla Editable y Corrección Manual
- TanStack Table con edición inline
- Split view (imagen + tabla)
- Zoom y pan en imagen
- Validación manual
- Guardar cambios

### Sprint 6: Exportación a Excel
- Generación con exceljs
- Formato estándar de actas
- Descarga de archivos

### Sprint 7: Ingesta de Datos a BD Principal
- Validación pre-ingesta
- Inserción en tabla Nota
- Transacciones con rollback
- Resumen de resultados

### Sprint 8: Gestión de Actas y Workflow
- CRUD de actas
- Estados del workflow
- Filtros y búsqueda
- Timeline

### Sprint 9: Optimización y Testing Completo
- Procesamiento paralelo
- Queue (Bull opcional)
- Error handling robusto
- Tests E2E (Playwright)
- Coverage > 80%

### Sprint 10: Deployment y Documentación
- Docker y Nginx
- SSL/HTTPS
- Documentación API
- Manual de usuario
- Integración con sistema principal

---

## Técnicas de OCR Aplicadas

### Preprocesamiento de Imagen
1. **Binarización**: Blanco y negro puro
2. **Deskewing**: Corrección de inclinación
3. **Reducción de ruido**: Limpieza de pixeles
4. **Normalización**: Mejora de contraste

### Procesamiento con IA
1. **CNN**: Extracción de características visuales
2. **RNN/LSTM Bidireccional**: Procesamiento secuencial con contexto
3. **CTC (Connectionist Temporal Classification)**: Decodificación sin segmentación previa
4. **Gemini 2.5 Pro**: Modelo de IA multimodal para OCR avanzado

### Ingeniería de Prompts
- System Instructions personalizadas
- Few-Shot Learning con ejemplos reales
- Estructura de respuesta definida (JSON)
- Manejo de casos especiales

---

## Stack Tecnológico

**Backend:**
- Node.js + Express + TypeScript
- Prisma ORM
- Gemini 2.5 Pro (via OpenRouter o API oficial)
- pdfjs-dist, canvas, sharp
- multer, exceljs

**Frontend:**
- Vite + React 19 + TypeScript
- shadcn/ui + Tailwind CSS
- TanStack Table (tabla editable)
- react-zoom-pan-pinch (zoom de imagen)
- react-dropzone (upload)
- react-hot-toast

**Testing:**
- Jest + Supertest (backend)
- Vitest + Testing Library (frontend)
- Playwright (E2E)

---

## Duración Estimada

- **Sprints 1-3:** 1.5 semanas (fundación + upload)
- **Sprints 4-5:** 2 semanas (OCR + edición)
- **Sprints 6-8:** 2 semanas (export + ingesta + gestión)
- **Sprints 9-10:** 1.5 semanas (optimización + deployment)

**Total:** ~7 semanas

---

## Progreso

- [ ] Sprint 1
- [ ] Sprint 2
- [ ] Sprint 3
- [ ] Sprint 4
- [ ] Sprint 5
- [ ] Sprint 6
- [ ] Sprint 7
- [ ] Sprint 8
- [ ] Sprint 9
- [ ] Sprint 10
