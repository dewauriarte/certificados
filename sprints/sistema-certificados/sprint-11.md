# Sprint 11: Dashboard, Reportes y Configuración

## Backend

### Instalación
- [ ] Instalar: `exceljs` (para reportes Excel)

### Services
- [ ] Crear `src/services/reportes.service.ts`
  - [ ] Reporte de estudiantes
  - [ ] Reporte de matrículas por año
  - [ ] Reporte de certificados emitidos
  - [ ] Reporte de solicitudes por estado
  - [ ] Estadísticas generales
- [ ] Crear `src/services/estadisticas.service.ts`
  - [ ] Total estudiantes activos
  - [ ] Certificados del mes
  - [ ] Solicitudes pendientes
  - [ ] Pagos por validar

### Controllers
- [ ] `src/controllers/dashboard.controller.ts`
- [ ] GET `/api/dashboard/stats`
- [ ] GET `/api/dashboard/grafico-certificados`
- [ ] GET `/api/dashboard/grafico-solicitudes`
- [ ] `src/controllers/reportes.controller.ts`
- [ ] GET `/api/reportes/estudiantes`
- [ ] GET `/api/reportes/matriculas`
- [ ] GET `/api/reportes/certificados`
- [ ] POST `/api/reportes/excel`

### Routes
- [ ] `src/routes/dashboard.routes.ts`
- [ ] `src/routes/reportes.routes.ts`

### Configuración Institucional (Única)
- [ ] Controller para configuración
- [ ] GET `/api/config/institucion` (obtiene la única institución activa)
- [ ] PUT `/api/config/institucion` (actualiza la institución activa)
- [ ] **NOTA**: Solo hay UNA institución por instalación

### Parámetros del Sistema
- [ ] `src/repositories/parametro.repository.ts`
- [ ] `src/services/parametro.service.ts`
- [ ] GET `/api/parametros` (lista todos los parámetros)
- [ ] PUT `/api/parametros/:codigo` (actualiza valor de parámetro)
- [ ] Parámetros configurables:
  - [ ] Tiempo máximo de sesión
  - [ ] Intentos máximos de login
  - [ ] Días para expirar contraseña
  - [ ] Formato de número de expediente
  - [ ] Texto legal para certificados
  - [ ] Configuración de emails SMTP
- [ ] Upload de logo
- [ ] Upload de firma del director
- [ ] Configuración de datos institucionales:
  - [ ] Código modular
  - [ ] Nombre de la institución
  - [ ] UGEL
  - [ ] Distrito, provincia, departamento
  - [ ] Director y cargo
  - [ ] Texto legal para certificados

### Configuración de Niveles y Grados
- [ ] GET `/api/config/niveles` (Inicial, Primaria, Secundaria)
- [ ] POST `/api/config/niveles`
- [ ] PUT `/api/config/niveles/:id`
- [ ] GET `/api/config/grados` (grados configurables 1-10)
- [ ] POST `/api/config/grados`
- [ ] PUT `/api/config/grados/:id`
- [ ] DELETE `/api/config/grados/:id`

### Configuración de Métodos de Pago
- [ ] GET `/api/config/metodos-pago`
- [ ] POST `/api/config/metodos-pago`
- [ ] PUT `/api/config/metodos-pago/:id`
- [ ] PUT `/api/config/metodos-pago/:id/toggle`
- [ ] Configurar comisiones por método

### Configuración de Pasarelas
- [ ] GET `/api/config/pasarelas`
- [ ] PUT `/api/config/pasarelas/:id` (credenciales)
- [ ] PUT `/api/config/pasarelas/:id/toggle`

---

## Frontend

### Instalación
- [ ] Instalar: `recharts` (gráficos)

### Types
- [ ] `src/types/dashboard.types.ts`
- [ ] `src/types/reporte.types.ts`

### Services
- [ ] `src/services/dashboard.service.ts`
- [ ] `src/services/reportes.service.ts`

### Hooks
- [ ] `src/hooks/useDashboard.ts`
- [ ] `src/hooks/useReportes.ts`

### Componentes Dashboard
- [ ] `src/components/dashboard/StatsCard.tsx`
- [ ] `src/components/dashboard/GraficoCertificados.tsx`
- [ ] `src/components/dashboard/GraficoSolicitudes.tsx`
- [ ] `src/components/dashboard/GraficoPagosPorMetodo.tsx` (⚡ NUEVO)
- [ ] `src/components/dashboard/ActividadReciente.tsx`
- [ ] `src/components/dashboard/SolicitudesPendientes.tsx`
- [ ] `src/components/dashboard/PagosPendientes.tsx` (⚡ NUEVO)

### Páginas
- [ ] `src/pages/dashboard/DashboardPage.tsx`
- [ ] `src/pages/reportes/ReportesPage.tsx`
- [ ] `src/pages/configuracion/ConfigPage.tsx`

### Componentes Reportes
- [ ] `src/components/reportes/FiltrosReporte.tsx`
- [ ] `src/components/reportes/TablaReporte.tsx`
- [ ] `src/components/reportes/ExportarExcel.tsx`

### Configuración Institucional
- [ ] `src/components/configuracion/InstitucionForm.tsx`
- [ ] `src/components/configuracion/UploadLogo.tsx`
- [ ] `src/components/configuracion/UploadFirma.tsx`
- [ ] **NOTA**: Solo configurar UNA institución

### Configuración de Niveles y Grados (⚡ NUEVO)
- [ ] `src/components/configuracion/NivelesList.tsx`
- [ ] `src/components/configuracion/NivelForm.tsx`
- [ ] `src/components/configuracion/GradosList.tsx`
- [ ] `src/components/configuracion/GradoForm.tsx`
- [ ] Grados configurables (1-10)

### Configuración de Pagos (⚡ NUEVO)
- [ ] `src/components/configuracion/MetodosPagoConfig.tsx`
- [ ] `src/components/configuracion/MetodoPagoForm.tsx`
- [ ] `src/components/configuracion/ComisionesConfig.tsx`
- [ ] `src/components/configuracion/PasarelasConfig.tsx`
- [ ] `src/components/configuracion/PasarelaCredencialesForm.tsx`

### Features Dashboard
- [ ] Cards con estadísticas principales:
  - [ ] Total estudiantes activos
  - [ ] Certificados del mes
  - [ ] Solicitudes pendientes
  - [ ] Pagos por validar (⚡ NUEVO)
- [ ] Gráfico de certificados por mes
- [ ] Gráfico de solicitudes por estado
- [ ] Gráfico de pagos por método (⚡ NUEVO)
- [ ] Tabla de actividad reciente
- [ ] Lista de tareas pendientes
- [ ] Mostrar datos de la institución configurada

### Features Reportes
- [ ] Filtros por rango de fechas
- [ ] Filtros por estado
- [ ] Vista previa de datos
- [ ] Exportar a Excel
- [ ] Imprimir

---

## Testing

### Backend
- [ ] Test estadísticas
- [ ] Test generación de reportes
- [ ] Test exportación a Excel

### Frontend
- [ ] Test StatsCard
- [ ] Test gráficos
- [ ] Test exportación

---

## Verificación
- [ ] Dashboard muestra estadísticas
- [ ] Gráficos funcionan (certificados, solicitudes, pagos)
- [ ] Reportes se generan
- [ ] Exportación a Excel funciona
- [ ] Configuración institucional se guarda
- [ ] Solo hay UNA institución configurada
- [ ] Upload de logo funciona
- [ ] Upload de firma funciona
- [ ] Niveles educativos se configuran
- [ ] Grados se configuran (1-10 flexibles)
- [ ] Métodos de pago se configuran
- [ ] Comisiones se configuran
- [ ] Pasarelas se configuran (credenciales)
- [ ] Tests pasan
