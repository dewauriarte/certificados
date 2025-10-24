# Sprint 4: Integración con Gemini AI (OCR)

## Backend

### Instalación
- [ ] Instalar: `@google/generative-ai`
- [ ] Instalar: `openai` (para OpenRouter)

### Configuración
- [ ] Crear `src/config/gemini.ts`
- [ ] Configurar API Key en `.env`
- [ ] Configurar modelo: `gemini-2.0-flash-exp` o `gemini-2.5-pro`
- [ ] Opción para OpenRouter o API oficial

### Gemini OCR Service
- [ ] Crear `src/services/gemini-ocr.service.ts`
- [ ] **System Instructions**: Prompt base para actas
- [ ] **Few-Shot Learning**: Ejemplos de actas procesadas
- [ ] Método `extractDataFromImage()`
  - [ ] Enviar imagen optimizada
  - [ ] Aplicar ingeniería de prompts
  - [ ] Recibir respuesta estructurada (JSON)

### Ingeniería de Prompts
- [ ] Crear `src/prompts/acta-prompt.ts`
- [ ] Prompt detallado para:
  - [ ] Identificar encabezado (institución, año, grado, sección)
  - [ ] Extraer lista de estudiantes
  - [ ] Extraer notas por área curricular
  - [ ] Extraer situación final
  - [ ] Manejar casos especiales (traslados, retiros)
- [ ] Few-shot examples incluidos en prompt

### Data Parser Service
- [ ] Crear `src/services/data-parser.service.ts`
- [ ] Método `parseGeminiResponse()`
- [ ] Validar estructura JSON
- [ ] Normalizar datos
- [ ] Validar rangos de notas (0-20)
- [ ] Detectar inconsistencias

### Validation Service
- [ ] Crear `src/services/validation.service.ts`
- [ ] Validar DNIs (formato y existencia)
- [ ] Validar nombres de estudiantes
- [ ] Validar áreas curriculares
- [ ] Validar notas
- [ ] Marcar campos con baja confianza

### Controller
- [ ] `src/controllers/actas.controller.ts`
- [ ] POST `/api/actas/process`
- [ ] Recibir imagen optimizada
- [ ] Enviar a Gemini
- [ ] Parsear respuesta
- [ ] Validar datos
- [ ] Guardar en BD (ActaFisica.datosExtraidosJSON)
- [ ] Retornar datos + nivel de confianza

### Routes
- [ ] `src/routes/actas.routes.ts`

---

## Frontend

### Types
- [ ] Actualizar `src/types/acta.types.ts`
- [ ] Interfaces para datos extraídos

### Service
- [ ] Actualizar `src/services/actas.service.ts`
- [ ] Método `processActa()`

### Store
- [ ] Crear `src/store/previewStore.ts` (Zustand)
- [ ] Estado: datos extraídos, imagen, confianza
- [ ] Acciones para editar datos

### Componentes
- [ ] `src/components/actas/ProcessingStatus.tsx`
- [ ] `src/components/actas/ImageViewer.tsx`
- [ ] `src/components/actas/ExtractedData.tsx`
- [ ] `src/components/actas/ConfidenceIndicator.tsx`

### Páginas
- [ ] `src/pages/actas/ActaProcessing.tsx`

### Features
- [ ] Mostrar imagen procesándose
- [ ] Loading state durante llamada a Gemini
- [ ] Mostrar datos extraídos
- [ ] Indicadores de confianza por campo
- [ ] Resaltar campos sospechosos

---

## Testing

### Backend
- [ ] Test integración con Gemini
- [ ] Test parsing de respuesta
- [ ] Test validaciones
- [ ] Mock de Gemini API

### Frontend
- [ ] Test ProcessingStatus
- [ ] Test ExtractedData

---

## Verificación
- [ ] Gemini procesa imagen correctamente
- [ ] Datos se extraen en formato JSON
- [ ] Validaciones funcionan
- [ ] Nivel de confianza se calcula
- [ ] Datos se guardan en BD
- [ ] Tests pasan
