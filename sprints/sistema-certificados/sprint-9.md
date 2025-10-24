# Sprint 9: Módulo de Pagos Modernos (Yape, Plin, POS, Pasarelas)

## Backend

### Repositories
- [ ] `src/repositories/pago.repository.ts`
- [ ] `src/repositories/metodoPago.repository.ts`
- [ ] `src/repositories/pagoDetalle.repository.ts`
- [ ] `src/repositories/pasarelaPago.repository.ts`
- [ ] `src/repositories/webhookPago.repository.ts`
- [ ] `src/repositories/conciliacionBancaria.repository.ts`

### Services

#### Servicio Principal de Pagos
- [ ] Crear `src/services/pagos.service.ts`
  - [ ] Registrar pago (con múltiples métodos)
  - [ ] Generar número de orden automático
  - [ ] Calcular comisiones por método
  - [ ] Calcular monto neto (monto - comisión)
  - [ ] Validar pago
  - [ ] Conciliar pago
  - [ ] Rechazar pago

#### Servicio de Métodos de Pago
- [ ] Crear `src/services/metodosPago.service.ts`
  - [ ] Obtener métodos activos
  - [ ] Configurar comisiones
  - [ ] Validar método según tipo

#### Servicio de Pasarelas
- [ ] Crear `src/services/pasarelas.service.ts`
  - [ ] Integrar con Niubiz (Visanet)
  - [ ] Integrar con Culqi
  - [ ] Integrar con Mercado Pago
  - [ ] Integrar con Izipay (BCP)
  - [ ] Procesar respuestas de pasarelas
  - [ ] Manejar webhooks

#### Servicio de Conciliación
- [ ] Crear `src/services/conciliacion.service.ts`
  - [ ] Subir archivo de extracto bancario
  - [ ] Parsear archivo (Excel, CSV, TXT)
  - [ ] Match automático con pagos registrados
  - [ ] Identificar diferencias
  - [ ] Generar reporte de conciliación

### Controllers

#### Pagos Controller
- [ ] `src/controllers/pagos.controller.ts`
- [ ] GET `/api/pagos`
- [ ] GET `/api/pagos/:id`
- [ ] POST `/api/pagos` (con soporte multi-método)
- [ ] PUT `/api/pagos/:id/validar`
- [ ] PUT `/api/pagos/:id/conciliar`
- [ ] PUT `/api/pagos/:id/rechazar`
- [ ] GET `/api/pagos/pendientes`
- [ ] GET `/api/pagos/:id/detalles`
- [ ] GET `/api/pagos/reporte/metodos`

#### Métodos de Pago Controller
- [ ] `src/controllers/metodosPago.controller.ts`
- [ ] GET `/api/metodos-pago`
- [ ] GET `/api/metodos-pago/activos`
- [ ] POST `/api/metodos-pago`
- [ ] PUT `/api/metodos-pago/:id`
- [ ] PUT `/api/metodos-pago/:id/toggle`

#### Pasarelas Controller
- [ ] `src/controllers/pasarelas.controller.ts`
- [ ] GET `/api/pasarelas`
- [ ] POST `/api/pasarelas/:id/configurar`
- [ ] POST `/api/pasarelas/:codigo/procesar-pago`
- [ ] POST `/api/webhooks/:pasarela` (pública)
- [ ] GET `/api/pasarelas/:id/transacciones`

#### Conciliación Controller
- [ ] `src/controllers/conciliacion.controller.ts`
- [ ] GET `/api/conciliacion`
- [ ] POST `/api/conciliacion/subir-archivo`
- [ ] GET `/api/conciliacion/:id/detalles`
- [ ] POST `/api/conciliacion/:id/confirmar`
- [ ] GET `/api/conciliacion/:id/diferencias`

### Routes
- [ ] `src/routes/pagos.routes.ts`
- [ ] `src/routes/metodosPago.routes.ts`
- [ ] `src/routes/pasarelas.routes.ts`
- [ ] `src/routes/webhooks.routes.ts` (pública)
- [ ] `src/routes/conciliacion.routes.ts`

### Upload de Archivos
- [ ] Configurar multer para comprobantes
- [ ] Middleware de upload
- [ ] Validar formatos de comprobantes (PDF, JPG, PNG)
- [ ] Validar formatos de extractos bancarios (Excel, CSV, TXT)
- [ ] Almacenar comprobantes
- [ ] Almacenar extractos bancarios

### Instalación de Paquetes
- [ ] Instalar SDKs de pasarelas:
  - [ ] `niubiz-sdk` o API REST
  - [ ] `culqi-node`
  - [ ] `mercadopago`
  - [ ] SDK de Izipay
- [ ] Instalar parsers:
  - [ ] `exceljs` (leer extractos)
  - [ ] `csv-parser`
- [ ] Instalar validación:
  - [ ] `crypto` (verificar firmas de webhooks)

---

## Frontend

### Types
- [ ] `src/types/pago.types.ts`
- [ ] `src/types/metodoPago.types.ts`
- [ ] `src/types/pasarela.types.ts`
- [ ] `src/types/conciliacion.types.ts`

### Services
- [ ] `src/services/pagos.service.ts`
- [ ] `src/services/metodosPago.service.ts`
- [ ] `src/services/pasarelas.service.ts`
- [ ] `src/services/conciliacion.service.ts`

### Hooks
- [ ] `src/hooks/usePagos.ts`
- [ ] `src/hooks/useMetodosPago.ts`
- [ ] `src/hooks/usePasarelas.ts`
- [ ] `src/hooks/useConciliacion.ts`

### Componentes

#### Pagos Básicos
- [ ] `src/components/pagos/PagosList.tsx`
- [ ] `src/components/pagos/PagoCard.tsx`
- [ ] `src/components/pagos/PagoForm.tsx` (multi-método)
- [ ] `src/components/pagos/ValidarPago.tsx`
- [ ] `src/components/pagos/UploadComprobante.tsx`
- [ ] `src/components/pagos/VisorComprobante.tsx`

#### Métodos de Pago
- [ ] `src/components/pagos/MetodosPagoList.tsx`
- [ ] `src/components/pagos/SelectorMetodoPago.tsx`
- [ ] `src/components/pagos/YapeForm.tsx`
- [ ] `src/components/pagos/PlinForm.tsx`
- [ ] `src/components/pagos/POSForm.tsx`
- [ ] `src/components/pagos/TarjetaForm.tsx`
- [ ] `src/components/pagos/QRDisplay.tsx`
- [ ] `src/components/pagos/DetallesPagoMulti.tsx`

#### Pasarelas
- [ ] `src/components/pasarelas/PasarelasList.tsx`
- [ ] `src/components/pasarelas/ConfigurarPasarela.tsx`
- [ ] `src/components/pasarelas/NiubizCheckout.tsx`
- [ ] `src/components/pasarelas/CulqiCheckout.tsx`
- [ ] `src/components/pasarelas/MercadoPagoCheckout.tsx`
- [ ] `src/components/pasarelas/WebhookLogs.tsx`

#### Conciliación
- [ ] `src/components/conciliacion/ConciliacionList.tsx`
- [ ] `src/components/conciliacion/UploadExtracto.tsx`
- [ ] `src/components/conciliacion/MatchingTable.tsx`
- [ ] `src/components/conciliacion/DiferenciasReport.tsx`
- [ ] `src/components/conciliacion/ConfirmarConciliacion.tsx`

### Páginas

#### Pagos
- [ ] `src/pages/pagos/PagosPage.tsx`
- [ ] `src/pages/pagos/DetailPage.tsx`
- [ ] `src/pages/pagos/ValidarPage.tsx`
- [ ] `src/pages/pagos/RegistrarPage.tsx`

#### Configuración
- [ ] `src/pages/pagos/MetodosPagoPage.tsx`
- [ ] `src/pages/pagos/PasarelasPage.tsx`
- [ ] `src/pages/pagos/ConfigPasarelaPage.tsx`

#### Conciliación
- [ ] `src/pages/conciliacion/ConciliacionPage.tsx`
- [ ] `src/pages/conciliacion/NuevaConciliacionPage.tsx`
- [ ] `src/pages/conciliacion/DetalleConciliacionPage.tsx`

### Features

#### Registro de Pagos
- [ ] Selector de método de pago (Yape, Plin, POS, etc.)
- [ ] Formularios dinámicos según método:
  - [ ] Yape: celular, nombre titular
  - [ ] Plin: celular, nombre titular
  - [ ] POS: terminal ID, lote, trace, autorización, últimos 4 dígitos
  - [ ] Tarjeta: tipo, últimos 4 dígitos, cuotas
  - [ ] QR: código QR, QR ID
- [ ] Split payments (múltiples métodos en un pago)
- [ ] Cálculo automático de comisiones
- [ ] Cálculo automático de monto neto
- [ ] Upload de comprobante
- [ ] Vista previa de comprobante

#### Validación
- [ ] Validación de pago
- [ ] Validación de datos de transacción
- [ ] Verificación con extracto bancario

#### Pasarelas
- [ ] Procesar pago con Niubiz
- [ ] Procesar pago con Culqi
- [ ] Procesar pago con Mercado Pago
- [ ] Procesar pago con Izipay
- [ ] Recibir y procesar webhooks
- [ ] Logs de transacciones

#### Conciliación Bancaria
- [ ] Upload de extracto bancario (Excel, CSV)
- [ ] Parsing automático de extracto
- [ ] Matching automático con pagos
- [ ] Visualizar diferencias
- [ ] Confirmar conciliación
- [ ] Reporte de conciliación

#### Reportes
- [ ] Filtros (estado, fecha, monto, método)
- [ ] Reporte por método de pago
- [ ] Reporte de comisiones
- [ ] Dashboard de pagos (gráficos)
- [ ] Exportar a Excel

---

## Testing

### Backend
- [ ] Test registro de pago simple
- [ ] Test registro de pago multi-método
- [ ] Test cálculo de comisiones
- [ ] Test cálculo de monto neto
- [ ] Test validación
- [ ] Test upload de comprobante
- [ ] Test integración con pasarelas (mocks)
- [ ] Test procesamiento de webhooks
- [ ] Test conciliación bancaria
- [ ] Test parsing de extractos
- [ ] Test matching automático

### Frontend
- [ ] Test PagoForm multi-método
- [ ] Test SelectorMetodoPago
- [ ] Test YapeForm
- [ ] Test POSForm
- [ ] Test UploadComprobante
- [ ] Test ValidarPago
- [ ] Test UploadExtracto
- [ ] Test MatchingTable

---

## Verificación
- [ ] Pagos funcionan end-to-end
- [ ] Registro con Yape funciona
- [ ] Registro con Plin funciona
- [ ] Registro con POS funciona
- [ ] Pagos con múltiples métodos funcionan (split)
- [ ] Comisiones se calculan correctamente
- [ ] Monto neto se calcula automáticamente
- [ ] Upload de comprobante funciona
- [ ] Validación funciona
- [ ] Integración con Niubiz funciona
- [ ] Integración con Culqi funciona
- [ ] Integración con Mercado Pago funciona
- [ ] Webhooks se procesan correctamente
- [ ] Upload de extracto bancario funciona
- [ ] Matching automático funciona
- [ ] Conciliación bancaria funciona
- [ ] Reportes se generan correctamente
- [ ] Tests pasan
