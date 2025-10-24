# Sprint 0: Módulo de Verificación Pública (Sin Autenticación) 🌐

## Descripción
Módulo público para la búsqueda y verificación de certificados sin necesidad de autenticación, complementario a certificado.minedu.gob.pe. Este módulo cubre específicamente certificados del período 1985-2013 (no disponibles en el sistema MINEDU que solo cubre desde 2013).

## Backend

### Endpoints Públicos (Sin Auth)
- [ ] GET `/api/public/verificar/:codigoVirtual`
- [ ] POST `/api/public/buscar-certificado`
  - Búsqueda por DNI
  - Búsqueda por código virtual
  - Búsqueda por número de certificado
- [ ] GET `/api/public/certificado/:id/preview`
  - Vista previa del certificado (datos básicos)
- [ ] GET `/api/public/certificado/:id/descargar`
  - Descarga PDF (si está autorizado públicamente)
- [ ] POST `/api/public/verificar-qr`
  - Verificación por código QR
- [ ] POST `/api/public/registrar-verificacion`
  - Registro de verificación con IP, user-agent

### Services
- [ ] Crear `src/services/publicVerification.service.ts`
  - Verificar autenticidad por hash SHA-256
  - Validar código virtual
  - Registrar intentos de verificación
  - Limitar información sensible
  - Rate limiting para prevenir abuso

### Security
- [ ] Rate limiting por IP
- [ ] CAPTCHA para búsquedas múltiples
- [ ] Ocultar información sensible
- [ ] Registro de todas las verificaciones
- [ ] Límite de descargas por IP/día

---

## Frontend

### Página Principal de Verificación
- [ ] Crear `src/pages/public/VerificarHome.tsx`
  - Landing page complementaria a certificado.minedu.gob.pe (período 1985-2013)
  - Formulario de búsqueda prominente
  - Instrucciones claras
  - Sin necesidad de login

### Componentes de Búsqueda
- [ ] `src/components/public/BusquedaCertificado.tsx`
  - Input para código virtual
  - Input para DNI
  - Botón de búsqueda
  - Validación en tiempo real
- [ ] `src/components/public/EscanearQR.tsx`
  - Lector de QR con cámara
  - Upload de imagen con QR
  - Procesamiento automático

### Resultados de Verificación
- [ ] `src/components/public/ResultadoVerificacion.tsx`
  - Mostrar datos básicos del certificado
  - Estado de validez
  - Fecha de emisión
  - Institución educativa
  - Estudiante (parcialmente oculto por privacidad)
- [ ] `src/components/public/CertificadoPublicoPreview.tsx`
  - Vista previa del certificado
  - Marca de agua "VISTA PREVIA"
  - Información de autenticidad

### Descarga y Validación
- [ ] `src/components/public/DescargarCertificado.tsx`
  - Botón de descarga (si autorizado)
  - Verificación CAPTCHA antes de descarga
  - Contador de descargas
- [ ] `src/components/public/ValidacionSeguridad.tsx`
  - Mostrar hash SHA-256
  - Explicación de seguridad
  - Sello de tiempo de verificación

### UI/UX Features
- [ ] Diseño responsive
- [ ] Accesibilidad WCAG 2.1 AA
- [ ] Multi-idioma (español/quechua)
- [ ] Modo alto contraste
- [ ] Breadcrumbs de navegación
- [ ] FAQ y ayuda contextual

---

## Casos de Uso

### 1. Verificación por Código Virtual
```
1. Usuario ingresa código virtual
2. Sistema valida formato
3. Busca certificado en BD
4. Registra verificación
5. Muestra resultado
```

### 2. Verificación por QR
```
1. Usuario escanea QR
2. Sistema extrae código
3. Redirige a página de resultados
4. Muestra certificado verificado
```

### 3. Búsqueda por DNI
```
1. Usuario ingresa DNI
2. Sistema busca certificados asociados
3. Muestra lista de certificados (información básica)
4. Usuario selecciona para ver detalles
```

---

## Seguridad y Privacidad

### Información Pública
- ✅ Código virtual
- ✅ Fecha de emisión
- ✅ Institución educativa
- ✅ Nivel educativo
- ✅ Estado del certificado

### Información Protegida
- ⚠️ Notas detalladas (solo con autorización)
- ⚠️ Dirección personal

### Información Visible
- ✅ DNI completo del estudiante
- ✅ Nombres completos

### Rate Limiting
- 10 búsquedas por IP por minuto
- 100 verificaciones por IP por día
- 5 descargas por IP por día
- CAPTCHA después de 3 búsquedas consecutivas

---

## Testing

### Backend
- [ ] Test endpoints públicos
- [ ] Test rate limiting
- [ ] Test validación de hash
- [ ] Test registro de verificaciones
- [ ] Test seguridad de datos

### Frontend
- [ ] Test búsqueda por código
- [ ] Test búsqueda por DNI
- [ ] Test escaneo QR
- [ ] Test descarga de PDF
- [ ] Test responsive design

### E2E
- [ ] Flujo completo de verificación
- [ ] Pruebas de carga
- [ ] Pruebas de seguridad

---

## Métricas de Éxito

- 📊 Tiempo de respuesta < 2 segundos
- 📊 99.9% uptime
- 📊 0 filtraciones de datos sensibles
- 📊 > 1000 verificaciones diarias
- 📊 Satisfacción del usuario > 85%

---

## Integración con Sistema Principal

### Base de Datos
- Tabla `verificacion` para registrar todas las verificaciones
- Índices optimizados para búsquedas públicas
- Cache Redis para consultas frecuentes

### CDN y Optimización
- CloudFlare para cacheo de assets
- Lazy loading de componentes
- Compresión de imágenes y PDFs
- Service Worker para offline

### Monitoreo
- Google Analytics (anonimizado)
- Sentry para errores
- DataDog para performance
- Logs de auditoría

---

## Verificación Final

- [ ] Búsqueda sin autenticación funciona
- [ ] Verificación por código virtual funciona
- [ ] Verificación por QR funciona
- [ ] Descarga de PDF funciona (con restricciones)
- [ ] Rate limiting activo
- [ ] DNI y nombres completos visibles
- [ ] Registro de verificaciones funciona
- [ ] UI responsive y accesible
- [ ] Tests pasan
- [ ] Complementario a certificado.minedu.gob.pe (período 1985-2013)
