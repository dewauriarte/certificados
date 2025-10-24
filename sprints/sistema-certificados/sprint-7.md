# Sprint 7: Generación de Certificados (PDF, QR, Verificación)

## Backend

### Instalación
- [ ] Instalar: `puppeteer`, `qrcode`, `crypto` (hash SHA-256)

### Repositories
- [ ] `src/repositories/certificado.repository.ts`
- [ ] `src/repositories/certificadoDetalle.repository.ts`
- [ ] `src/repositories/certificadoNota.repository.ts`
- [ ] `src/repositories/verificacion.repository.ts`

### Services
- [ ] Crear `src/services/certificado.service.ts`
  - [ ] Generar código virtual único (automático)
  - [ ] Recopilar datos del estudiante
  - [ ] Registrar años y grados completados
  - [ ] Registrar notas por año/grado/área
  - [ ] Calcular promedio general
  - [ ] Validar datos antes de generar
  - [ ] Gestionar observaciones (traslados, retiros, SIAGIE, etc.)
- [ ] Crear `src/services/pdf.service.ts`
  - [ ] Generar PDF con Puppeteer
  - [ ] Template HTML del certificado
  - [ ] Calcular hash SHA-256
  - [ ] Almacenar PDF (local/S3)
- [ ] Crear `src/services/qr.service.ts`
  - [ ] Generar código QR con URL de verificación
  - [ ] Guardar imagen QR
- [ ] Crear `src/services/verificacion.service.ts`
  - [ ] Verificar certificado por código virtual
  - [ ] Registrar verificaciones
  - [ ] Capturar IP, user-agent, ubicación

### Controllers
- [ ] `src/controllers/certificado.controller.ts`
  - [ ] GET `/api/certificados`
  - [ ] GET `/api/certificados/:id`
  - [ ] POST `/api/certificados` (crear registro base)
  - [ ] POST `/api/certificados/:id/generar-pdf` (generar PDF)
  - [ ] GET `/api/certificados/:id/pdf` (descargar)
  - [ ] GET `/api/certificados/estudiante/:id`
  - [ ] POST `/api/certificados/:id/anular`
  - [ ] POST `/api/certificados/:id/rectificar`
  - [ ] GET `/api/certificados/verificar/:codigo` (pública, sin auth)

### Routes
- [ ] Crear `src/routes/certificado.routes.ts`
  - [ ] Rutas privadas con auth
  - [ ] Ruta pública de verificación

### Estructura de Datos
```typescript
Certificado {
  id, codigoVirtual, numero, estudiante_id,
  fechaEmision, horaEmision, lugarEmision,
  gradosCompletados[], situacionFinal,
  promedioGeneral, urlPdf, hashPdf, urlQr,
  observaciones..., ordenMerito, estado,
  version, esRectificacion
}

CertificadoDetalle {
  certificado_id, anioLectivo_id, grado_id,
  situacionFinal, observaciones, orden
}

CertificadoNota {
  certificadoDetalle_id, area_id,
  nota, notaLiteral, esExonerado, orden
}
```

---

## Frontend

### Types
- [ ] `src/types/certificado.types.ts`
- [ ] `src/types/certificadoDetalle.types.ts`
- [ ] `src/types/certificadoNota.types.ts`
- [ ] `src/types/verificacion.types.ts`

### Services
- [ ] `src/services/certificado.service.ts`

### Hooks
- [ ] `src/hooks/useCertificados.ts`

### Componentes

#### Gestión de Certificados
- [ ] `src/components/certificados/CertificadosList.tsx`
- [ ] `src/components/certificados/CertificadoCard.tsx`
- [ ] `src/components/certificados/GenerarCertificadoWizard.tsx`
  - [ ] Step 1: Seleccionar estudiante
  - [ ] Step 2: Registrar años y grados
  - [ ] Step 3: Registrar notas
  - [ ] Step 4: Observaciones
  - [ ] Step 5: Preview y confirmar

#### Formularios
- [ ] `src/components/certificados/HistorialAcademicoForm.tsx`
- [ ] `src/components/certificados/NotasPorAnioForm.tsx`
- [ ] `src/components/certificados/ObservacionesForm.tsx`

#### Visualización
- [ ] `src/components/certificados/PreviewCertificado.tsx`
- [ ] `src/components/certificados/VisorPDF.tsx`
- [ ] `src/components/certificados/QRDisplay.tsx`

#### Verificación
- [ ] `src/components/verificacion/VerificacionPublica.tsx` (sin login)
- [ ] `src/components/verificacion/ResultadoVerificacion.tsx`

### Páginas
- [ ] `src/pages/certificados/CertificadosPage.tsx`
- [ ] `src/pages/certificados/GenerarPage.tsx`
- [ ] `src/pages/certificados/DetailPage.tsx`
- [ ] `src/pages/public/VerificarPage.tsx` (pública, sin layout privado)

### Features
- [ ] Wizard de generación paso a paso
- [ ] Validación de datos en cada paso
- [ ] Preview antes de generar PDF
- [ ] Descarga de PDF
- [ ] Visualización de QR
- [ ] Anulación con motivo
- [ ] Rectificaciones con versiones
- [ ] Verificación pública por código QR
- [ ] Historial de verificaciones
- [ ] **NOTA**: `institucion_id` se asigna automáticamente

---

## Testing

### Backend
- [ ] Test generar código virtual único
- [ ] Test crear certificado base
- [ ] Test registrar detalles y notas
- [ ] Test calcular promedio general
- [ ] Test generar PDF
- [ ] Test generar QR
- [ ] Test calcular hash SHA-256
- [ ] Test verificar certificado
- [ ] Test anular certificado
- [ ] Test rectificar certificado

### Frontend
- [ ] Test GenerarCertificadoWizard
- [ ] Test HistorialAcademicoForm
- [ ] Test NotasPorAnioForm
- [ ] Test PreviewCertificado
- [ ] Test VerificacionPublica

---

## Verificación
- [ ] Código virtual se genera automáticamente
- [ ] Certificado se registra con todos los datos
- [ ] Detalles por año/grado se guardan
- [ ] Notas por área se guardan
- [ ] Promedio general se calcula correctamente
- [ ] PDF se genera con todos los datos
- [ ] Hash SHA-256 se calcula
- [ ] QR se genera con URL de verificación
- [ ] Verificación pública funciona sin auth
- [ ] Anulación funciona con motivo
- [ ] Rectificaciones generan nueva versión
- [ ] Historial de verificaciones se registra
- [ ] `institucion_id` se asigna automáticamente
- [ ] Tests pasan
