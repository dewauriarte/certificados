# Mapeo de las 31 Tablas del Sistema a los Sprints

## Resumen
- **31 tablas** del sistema (excluyendo actafisica)
- **15 sprints** planificados (0-14)
- **Estado**: Verificación completa de cobertura

## Distribución de Tablas por Sprint

### Sprint 0: Verificación Pública
- `verificacion` (registros de verificaciones públicas)

### Sprint 1: Setup e Inicialización
- (No maneja tablas directamente)

### Sprint 2: Base de Datos y Prisma
- Configuración inicial de todas las tablas
- Migración y seeds

### Sprint 3: Autenticación y Autorización ✅
- `usuario`
- `rol`
- `permiso`
- `rolpermiso`
- `usuariorol`
- `institucionusuario` ✅
- `sesion`

### Sprint 4: Módulo de Estudiantes ✅
- `estudiante`

### Sprint 5: Configuración Académica
- `niveleducativo`
- `grado`
- `aniolectivo`
- `areacurricular`
- `curriculogrado`

### Sprint 6: Solicitudes y Trámites
- `tiposolicitud`
- `solicitud`
- `solicitudhistorial`

### Sprint 7: Generación de Certificados
- `certificado`
- `certificadodetalle`
- `certificadonota`
- `verificacion` (también usado en Sprint 0)

### Sprint 8: Búsquedas Avanzadas y Exportación
- Utiliza todas las tablas existentes para búsquedas
- Especializado en período histórico 1985-2013

### Sprint 9: Módulo de Pagos
- `metodopago`
- `pasarelapago`
- `pago`
- `pagodetalle`
- `webhookpago`
- `conciliacionbancaria`
- `conciliaciondetalle`

### Sprint 10: Módulo de Notificaciones ✅
- `notificacion` ✅

### Sprint 11: Dashboard, Reportes y Configuración ✅
- `configuracioninstitucion`
- `parametro` ✅

### Sprint 12: Seguridad y Logging ✅
- `auditoria` ✅

### Sprint 13: Testing y Optimización
- (No maneja tablas directamente)

### Sprint 14: Deployment y Documentación
- (No maneja tablas directamente)

---

## Tablas por Módulo

### Módulo de Configuración Institucional (2 tablas)
1. ✅ `configuracioninstitucion` - Sprint 11
2. ✅ `parametro` - Sprint 11

### Módulo Académico (5 tablas)
3. ✅ `niveleducativo` - Sprint 5
4. ✅ `grado` - Sprint 5
5. ✅ `aniolectivo` - Sprint 5
6. ✅ `areacurricular` - Sprint 5
7. ✅ `curriculogrado` - Sprint 5

### Módulo de Estudiantes (1 tabla)
8. ✅ `estudiante` - Sprint 4

### Módulo de Certificados (4 tablas)
9. ✅ `certificado` - Sprint 7
10. ✅ `certificadodetalle` - Sprint 7
11. ✅ `certificadonota` - Sprint 7
12. ✅ `verificacion` - Sprint 7 y Sprint 0

### Módulo de Solicitudes (3 tablas)
13. ✅ `tiposolicitud` - Sprint 6
14. ✅ `solicitud` - Sprint 6
15. ✅ `solicitudhistorial` - Sprint 6

### Módulo de Pagos (7 tablas)
16. ✅ `metodopago` - Sprint 9
17. ✅ `pasarelapago` - Sprint 9
18. ✅ `pago` - Sprint 9
19. ✅ `pagodetalle` - Sprint 9
20. ✅ `webhookpago` - Sprint 9
21. ✅ `conciliacionbancaria` - Sprint 9
22. ✅ `conciliaciondetalle` - Sprint 9

### Módulo de Usuarios y Seguridad (7 tablas)
23. ✅ `usuario` - Sprint 3
24. ✅ `rol` - Sprint 3
25. ✅ `permiso` - Sprint 3
26. ✅ `rolpermiso` - Sprint 3
27. ✅ `usuariorol` - Sprint 3
28. ✅ `institucionusuario` - Sprint 3
29. ✅ `sesion` - Sprint 3

### Módulo de Comunicación y Auditoría (2 tablas)
30. ✅ `notificacion` - Sprint 10
31. ✅ `auditoria` - Sprint 12

---

## Estado Actual

### ✅ Todas las tablas están correctamente asignadas

1. **Sprint 3** - ✅ Incluye manejo de `institucionusuario`
2. **Sprint 10** - ✅ Incluye manejo completo de `notificacion`
3. **Sprint 11** - ✅ Incluye manejo de `parametro`
4. **Sprint 12** - ✅ Incluye manejo completo de `auditoria`

### ✅ Todos los sprints correctamente asignados

- **Sprint 8**: Renombrado a "Búsquedas Avanzadas y Exportación" para evitar duplicación con Sprint 6
- Especialización en búsquedas del período histórico 1985-2013
- Exportación masiva de datos en múltiples formatos

---

## Verificación Final

✅ **31 de 31 tablas** correctamente asignadas y distribuidas en los sprints

Todas las tablas del sistema están ahora incluidas en sus respectivos sprints:
- Módulos funcionales claramente definidos
- Cada tabla tiene su sprint correspondiente
- Relaciones entre tablas respetadas
- Sistema completo y coherente
