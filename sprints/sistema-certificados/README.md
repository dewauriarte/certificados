# Sistema de Gestión de Certificados Educativos

## Descripción General
Sistema integral para la gestión de certificados y actas de estudios del período histórico 1985-2013 (período no cubierto por el sistema MINEDU actual que opera desde 2013). Permite la emisión, verificación y administración de certificados educativos con firma digital, código QR y verificación pública.

## Características Principales
- **Emisión de Certificados**: Generación de certificados con código QR y hash SHA-256
- **Verificación Pública**: Búsqueda y verificación sin necesidad de login (complementario a certificado.minedu.gob.pe para período 1985-2013)
- **Gestión de Solicitudes**: Workflow completo desde la solicitud hasta la entrega
- **Pagos Integrados**: Sistema de pagos con múltiples métodos y conciliación bancaria
- **Auditoría Completa**: Registro de todas las operaciones del sistema

## Roles del Sistema (7 roles)

### 1. **ADMIN** - Administrador
- Acceso total al sistema
- Configuración de institución
- Gestión de usuarios y roles
- Acceso a auditoría

### 2. **DIRECCION** - Director
- Firma y sella certificados
- Autoriza emisiones
- Supervisa el proceso

### 3. **MESA_PARTES** - Mesa de Partes
- Registra solicitudes
- Gestiona trámites
- Atención al público

### 4. **ENCARGADO_UGEL** - Encargado UGEL
- Valida certificados oficialmente
- Autoriza emisiones institucionales

### 5. **ENCARGADO_CAJA** - Encargado/Caja
- Valida pagos
- Procesa comprobantes
- Conciliación bancaria

### 6. **ENCARGADO_SIAGEC** - Encargado SIAGEC
- Gestión final de certificados digitales
- Procesamiento técnico

### 7. **PUBLICO** - Usuario Público
- Consulta certificados sin login
- Verifica autenticidad por código QR
- Descarga certificados públicos

## Estructura de Base de Datos (31 tablas)

### Módulo de Configuración Institucional
1. **configuracioninstitucion** - Datos de la institución educativa
2. **parametro** - Parámetros configurables del sistema

### Módulo Académico
3. **niveleducativo** - Niveles educativos (primaria, secundaria)
4. **grado** - Grados académicos
5. **aniolectivo** - Años lectivos
6. **areacurricular** - Áreas curriculares/materias
7. **curriculogrado** - Relación currículo-grado-año

### Módulo de Estudiantes
8. **estudiante** - Datos de estudiantes (todos mayores de edad)

### Módulo de Certificados
9. **certificado** - Certificados emitidos
10. **certificadodetalle** - Detalle por año/grado
11. **certificadonota** - Notas por área
12. **verificacion** - Registro de verificaciones públicas

### Módulo de Solicitudes
13. **tiposolicitud** - Tipos de solicitud disponibles
14. **solicitud** - Solicitudes de certificados
15. **solicitudhistorial** - Historial de estados

### Módulo de Pagos
16. **metodopago** - Métodos de pago configurados
17. **pasarelapago** - Configuración de pasarelas
18. **pago** - Pagos registrados
19. **pagodetalle** - Detalle de pagos
20. **webhookpago** - Webhooks de pasarelas
21. **conciliacionbancaria** - Conciliaciones
22. **conciliaciondetalle** - Detalle de conciliaciones

### Módulo de Usuarios y Seguridad
23. **usuario** - Usuarios del sistema
24. **rol** - Roles disponibles
25. **permiso** - Permisos del sistema
26. **rolpermiso** - Relación rol-permiso
27. **usuariorol** - Asignación de roles
28. **institucionusuario** - Usuarios por institución
29. **sesion** - Sesiones activas

### Módulo de Comunicación y Auditoría
30. **notificacion** - Notificaciones enviadas
31. **auditoria** - Log de auditoría

## Planificación de Desarrollo

### Sprint 1: Setup e Inicialización
- Instalación y configuración inicial
- Estructura de carpetas backend/frontend
- Configuración TypeScript, Vite, Express
- Health check y testing básico

### Sprint 2: Base de Datos y Prisma
- Migración de BD PostgreSQL
- Configuración Prisma
- Repositories base
- Seeds de datos iniciales

### Sprint 3: Autenticación y Autorización
- Login, registro, logout
- JWT y sesiones
- Roles y permisos
- Forgot/reset password
- Protección de rutas

### Sprint 4: Módulo de Estudiantes (CRUD) ✅
- Backend: CRUD completo de estudiantes
- Frontend: Lista, formularios, búsqueda
- Validaciones y filtros
- Tests

### Sprint 5: Configuración Académica
- CRUD de años lectivos
- CRUD de grados y niveles educativos
- CRUD de áreas curriculares
- Asignación de currículo por grado y año
- Validación de un solo año activo

### Sprint 6: Módulo de Solicitudes y Trámites
- CRUD de solicitudes de certificados
- Gestión de tipos de solicitud
- Estados y workflow de solicitudes
- Timeline e historial de cambios
- Número de expediente automático

### Sprint 7: Generación de Certificados
- Registro de historial académico
- Registro de notas por año/grado/área
- Generación de PDF con Puppeteer
- Código QR y verificación pública
- Anulaciones y rectificaciones
- Hash SHA-256 del PDF

### Sprint 8: Búsquedas Avanzadas y Exportación
- Búsqueda global en todas las entidades
- Filtros avanzados y complejos
- Exportación a Excel, PDF, CSV
- Especialización en período histórico 1985-2013

### Sprint 9: Módulo de Pagos
- Registro de pagos
- Upload de comprobantes
- Validación y conciliación
- Reportes de pagos

### Sprint 10: Módulo de Notificaciones
- Envío de emails
- Templates HTML
- Cron jobs
- UI de notificaciones

### Sprint 11: Dashboard, Reportes y Configuración
- Dashboard con estadísticas
- Gráficos (recharts)
- Reportes y exportación a Excel
- Configuración institucional

### Sprint 12: Seguridad y Logging
- Rate limiting
- Logging con winston
- Auditoría
- Error handling global

### Sprint 13: Testing Completo y Optimización
- Tests E2E (Playwright)
- Coverage > 80%
- Optimización de performance
- Code splitting

### Sprint 14: Deployment y Documentación
- Docker y Nginx
- SSL/HTTPS
- Documentación API (Swagger)
- Monitoreo y backups

---

## Stack Tecnológico

**Backend:**
- Node.js + Express + TypeScript
- Prisma ORM
- PostgreSQL
- JWT + bcrypt
- Puppeteer (PDFs)
- Nodemailer

**Frontend:**
- Vite + React 19 + TypeScript
- shadcn + Tailwind CSS
- React Router v6
- TanStack Query + Zustand
- React Hook Form + Zod
- Recharts

**Testing:**
- Jest + Supertest (backend)
- Vitest + Testing Library (frontend)
- Playwright (E2E)

---

## Duración Estimada

- **Sprints 1-3:** 2 semanas (fundación)
- **Sprints 4-7:** 4 semanas (módulos principales - configuración y certificados)
- **Sprints 8-10:** 2 semanas (pagos, notificaciones, dashboard)
- **Sprints 11-13:** 1.5 semanas (seguridad, testing y deployment)

**Total:** ~9.5 semanas

---

## Módulo Público (Sin Autenticación)

### Verificación de Certificados (Período 1985-2013)
- **URL Pública**: `/verificar`
- **Búsqueda por**: Código virtual, DNI del estudiante
- **Funcionalidad**: Complementario a certificado.minedu.gob.pe (que cubre desde 2013)
- **Características**:
  - Verificación por código QR
  - Visualización del certificado con DNI y nombres completos
  - Descarga de PDF (si está autorizado)
  - Validación de autenticidad (hash SHA-256)
  - Registro de verificaciones

## Progreso

- [x] Sprint 1 - Setup e Inicialización
- [x] Sprint 2 - Base de Datos y Prisma
- [x] Sprint 3 - Autenticación y Autorización
- [x] Sprint 4 - Módulo de Estudiantes
- [ ] Sprint 5 - Configuración Académica
- [ ] Sprint 6 - Solicitudes y Trámites
- [ ] Sprint 7 - Generación de Certificados
- [ ] Sprint 8 - Búsquedas Avanzadas y Exportación
- [ ] Sprint 9 - Módulo de Pagos
- [ ] Sprint 10 - Módulo de Notificaciones
- [ ] Sprint 11 - Dashboard y Reportes
- [ ] Sprint 12 - Seguridad y Logging
- [ ] Sprint 13 - Testing y Optimización
- [ ] Sprint 14 - Deployment y Documentación
