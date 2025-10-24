# 🗄️ Base de Datos - Sistema de Certificados

## 📂 Estructura de Archivos

```
bd/
├── sistema.sql                      # ❌ Schema original (RESPALDO)
│
├── 01_schema_optimizado.sql         # ✅ Tablas principales + correcciones
├── 02_certificados_usuarios.sql     # ✅ Certificados, usuarios y seguridad
├── 03_foreign_keys.sql              # ✅ Relaciones entre tablas
├── 04_indices.sql                   # ✅ 90+ índices de performance
├── 05_triggers_funciones.sql        # ✅ Automatizaciones
│
├── EJECUTAR_TODO.sql                # 🚀 Script consolidado (ejecutar este)
├── INSTRUCCIONES_MIGRACION.md       # 📖 Guía paso a paso
├── MEJORAS_APLICADAS.md             # 📋 Documentación de mejoras
└── README.md                        # 📄 Este archivo
```

---

## 🎯 Quick Start

### Opción 1: Script Consolidado (Más Rápido)

```bash
# Crear base de datos
psql -U postgres -c "CREATE DATABASE certificados_db;"

# Ejecutar todo
psql -U postgres -d certificados_db -f EJECUTAR_TODO.sql
```

### Opción 2: Scripts Individuales

```bash
psql -U postgres -d certificados_db -f 01_schema_optimizado.sql
psql -U postgres -d certificados_db -f 02_certificados_usuarios.sql
psql -U postgres -d certificados_db -f 03_foreign_keys.sql
psql -U postgres -d certificados_db -f 04_indices.sql
psql -U postgres -d certificados_db -f 05_triggers_funciones.sql
```

### Opción 3: PowerShell (Windows)

```powershell
# Variables
$PGUSER = "postgres"
$DBNAME = "certificados_db"

# Crear BD
psql -U $PGUSER -c "CREATE DATABASE $DBNAME;"

# Ejecutar scripts
Get-ChildItem "*.sql" | Where-Object { $_.Name -match "^\d{2}_" } | 
    Sort-Object Name | 
    ForEach-Object { 
        Write-Host "Ejecutando: $($_.Name)"
        psql -U $PGUSER -d $DBNAME -f $_.FullName 
    }
```

---

## 📊 Tablas del Sistema (35 tablas)

### 🏫 Configuración Institucional
- `ConfiguracionInstitucion` - Datos de la institución (solo UNA)
- `NivelEducativo` - Niveles educativos (Inicial, Primaria, Secundaria)
- `InstitucionUsuario` - Usuarios que administran la institución

### 🔷 Módulo de Estudiantes
- `Estudiante` - Datos personales
- `Matricula` - Matrículas por año lectivo
- `AnioLectivo` - Años académicos
- `Grado` - Grados flexibles (1-10, configurable)
- `Seccion` - Secciones por grado

### 📚 Módulo Académico
- `AreaCurricular` - Materias/cursos configurables
- `CurriculoGrado` - Currículo por grado
- `Periodo` - Bimestres/trimestres
- `Nota` - Calificaciones
- `Subsanacion` - Recuperaciones

### 🎓 Módulo de Certificados
- `Certificado` - Certificados emitidos
- `CertificadoDetalle` - Detalles por año
- `CertificadoNota` - Notas en certificado
- `Verificacion` - Log de verificaciones online

### 📄 Módulo OCR (IA)
- `ActaFisica` - Actas escaneadas procesadas con Gemini

### 📋 Módulo de Solicitudes
- `TipoSolicitud` - Tipos de trámites configurables
- `Solicitud` - Solicitudes de trámites
- `SolicitudHistorial` - Historial de cambios

### 💳 Módulo de Pagos Modernos
- `Pago` - Registro de pagos
- `MetodoPago` - Métodos de pago (Yape, Plin, POS, Tarjeta, Efectivo)
- `PagoDetalle` - Detalles de transacciones (multi-método)
- `PasarelaPago` - Pasarelas (Niubiz, Culqi, MercadoPago, Izipay)
- `WebhookPago` - Log de webhooks de pasarelas
- `ConciliacionBancaria` - Archivos de conciliación
- `ConciliacionDetalle` - Detalle de conciliación
- `Notificacion` - Notificaciones enviadas

### 👥 Módulo de Usuarios
- `Usuario` - Usuarios del sistema
- `Rol` - Roles de usuario
- `UsuarioRol` - Asignación de roles
- `Permiso` - Permisos del sistema
- `RolPermiso` - Permisos por rol
- `Sesion` - Sesiones activas

### 📊 Auditoría
- `Auditoria` - Log de operaciones
- `Parametro` - Parámetros del sistema

---

## 🚀 Mejoras Aplicadas

### ✅ Correcciones Críticas
1. **Multi-institución**: Sistema preparado para múltiples instituciones educativas independientes
2. **Institución única**: Restricción a UNA sola institución activa con asignación automática
3. **Campo sexo**: Ahora permite 'M' y 'H' (antes solo 'H')
4. **Timestamps**: Cambiado a `TIMESTAMPTZ` (con zona horaria)
5. **Validaciones**: Rangos de fechas, notas, montos
6. **Foreign Keys**: Comportamiento ON DELETE específico
7. **Grados flexibles**: Configurables de 1 a 10 (no hardcoded a 5)

### ⚡ Performance (130+ Índices)
- Índices por `institucion_id` en todas las tablas
- Índices simples en campos de búsqueda
- Índices compuestos para queries complejas
- Índices parciales para registros activos
- Índices GIN para búsquedas de texto y JSONB

### 🤖 Automatizaciones (20+ Triggers)
1. **Asignación automática de `institucion_id`** en todos los INSERT
2. Actualización automática de `fechaActualizacion`
3. Generación automática de códigos:
   - Código de matrícula: `2025-00001`
   - Número de expediente: `EXP-2025-000001`
   - Número de orden: `ORD-202501-00001`
4. Historial automático de solicitudes
5. Validación automática de certificados
6. **Validación de consistencia multi-institución**
7. **Cálculo automático de monto neto** (monto - comisión)
8. **Validación de suma de PagoDetalle**
9. Control de capacidad de secciones
10. Bloqueo automático de usuarios (5 intentos)
11. Control de reintentos en notificaciones

### 🔧 Funciones Útiles
- `obtener_institucion_default()` - Obtiene la institución configurada
- `obtener_institucion_sesion()` - Obtiene institución (alias)
- `calcular_edad(fecha_nac)` - Calcula edad actual
- `calcular_monto_neto_pago()` - Calcula monto neto automático
- `validar_estudiante_institucion()` - Valida pertenencia a institución
- `validar_consistencia_institucion()` - Valida consistencia de datos
- `validar_monto_pago_detalle()` - Valida suma de detalles de pago
- `limpiar_sesiones_expiradas()` - Limpia sesiones vencidas
- `refrescar_estadisticas()` - Actualiza vistas materializadas

---

## 🔗 Integración con Prisma

### Generar Schema Prisma
```bash
# Configurar .env
echo 'DATABASE_URL="postgresql://postgres:password@localhost:5432/certificados_db"' > .env

# Pull schema
npx prisma db pull

# Generar cliente
npx prisma generate

# Explorar (opcional)
npx prisma studio
```

### Variables de Entorno

**Sistema Certificados (puerto 4000)**
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/certificados_db"
PORT=4000
JWT_SECRET=tu_secret_key
```

**Módulo OCR (puerto 4001)**
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/certificados_db"
PORT=4001
GEMINI_API_KEY=tu_api_key_gemini
```

---

## 📖 Documentación Completa

- **[INSTRUCCIONES_MIGRACION.md](./INSTRUCCIONES_MIGRACION.md)** - Guía detallada de instalación
- **[MEJORAS_APLICADAS.md](./MEJORAS_APLICADAS.md)** - Lista completa de optimizaciones

---

## ⚙️ Requisitos

- PostgreSQL 13+ (recomendado 14+)
- Extensiones:
  - `uuid-ossp` (generación de UUIDs)
  - `pg_trgm` (búsquedas difusas)

---

## 🛡️ Seguridad

### Datos Sensibles
- ✅ Passwords hasheados (bcrypt)
- ✅ Tokens JWT para autenticación
- ✅ Auditoría completa de operaciones
- ✅ Control de intentos fallidos
- ✅ Bloqueo automático de usuarios

### Integridad
- ✅ Foreign Keys con restricciones
- ✅ Validaciones CHECK en campos críticos
- ✅ Campos únicos donde corresponde
- ✅ Triggers de validación

---

## 📊 Estadísticas

| Métrica | Valor |
|---------|-------|
| Tablas | 35 |
| Índices | 130+ |
| Triggers | 20+ |
| Funciones | 15+ |
| Foreign Keys | 50+ |
| Extensiones | 2 |
| Vistas Materializadas | 1 |

---

## 🎯 Casos de Uso

### Sistema Certificados
1. **Configuración institucional personalizada**
2. Registro de estudiantes por institución
3. Gestión de matrículas
4. Grados y áreas curriculares configurables
5. Registro de notas
6. Generación de certificados
7. Verificación online de certificados
8. Gestión de solicitudes de trámites
9. **Pagos modernos**: Yape, Plin, POS, Tarjetas, QR
10. **Integración con pasarelas** (Niubiz, Culqi, MercadoPago)
11. **Webhooks de pagos**
12. **Conciliación bancaria automática**
13. Sistema de notificaciones

### Módulo OCR
1. Subir actas físicas (PDF)
2. Procesamiento con Gemini AI
3. Extracción de datos a JSON
4. Revisión y edición de datos
5. Exportación a Excel
6. Almacenamiento en BD

---

## 🔍 Queries Útiles

### Verificar instalación
```sql
-- Listar todas las tablas
\dt

-- Contar tablas
SELECT COUNT(*) FROM information_schema.tables 
WHERE table_schema = 'public';

-- Ver índices por tabla
SELECT tablename, COUNT(*) as num_indices
FROM pg_indexes
WHERE schemaname = 'public'
GROUP BY tablename
ORDER BY num_indices DESC;
```

### Estadísticas
```sql
-- Datos de la institución
SELECT * FROM ConfiguracionInstitucion WHERE activo = true;

-- Estudiantes activos
SELECT COUNT(*) FROM Estudiante WHERE estado = 'ACTIVO';

-- Certificados por año
SELECT EXTRACT(YEAR FROM fechaEmision) as anio, COUNT(*) 
FROM Certificado 
GROUP BY anio 
ORDER BY anio DESC;

-- Solicitudes pendientes
SELECT estado, COUNT(*) 
FROM Solicitud 
GROUP BY estado;

-- Pagos por método
SELECT mp.nombre, COUNT(pd.id) as total
FROM MetodoPago mp
LEFT JOIN PagoDetalle pd ON pd.metodoPago_id = mp.id
GROUP BY mp.nombre;
```

---

## 🐛 Troubleshooting

### Error: Extension does not exist
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
```

### Error: Permission denied
```sql
-- Como superusuario
GRANT ALL PRIVILEGES ON DATABASE certificados_db TO tu_usuario;
```

### Error: Database already exists
```sql
DROP DATABASE IF EXISTS certificados_db;
CREATE DATABASE certificados_db;
```

---

## 📞 Soporte

1. Revisa `INSTRUCCIONES_MIGRACION.md` para guía detallada
2. Verifica que PostgreSQL sea 13+
3. Confirma que extensiones estén instaladas
4. Consulta logs de PostgreSQL: `pg_log/`

---

## ✅ Checklist de Instalación

- [ ] PostgreSQL 13+ instalado
- [ ] Base de datos `certificados_db` creada
- [ ] Scripts ejecutados (5 archivos SQL)
- [ ] Sin errores en ejecución
- [ ] **35 tablas creadas** ✓
- [ ] **130+ índices creados** ✓
- [ ] **20+ triggers funcionando** ✓
- [ ] **Institución configurada** en `ConfiguracionInstitucion`
- [ ] Seeds ejecutados (opcional)
- [ ] Prisma configurado
- [ ] Schema generado con `npx prisma db pull`
- [ ] Variables de entorno configuradas

---

## 🎉 ¡Base de Datos Lista!

Tu base de datos está **100% optimizada** y lista para:
- ✅ Migración con Prisma
- ✅ Alta performance
- ✅ Integridad de datos
- ✅ Auditoría completa
- ✅ Automatizaciones

**Próximo paso**: Generar schema Prisma con `npx prisma db pull`
