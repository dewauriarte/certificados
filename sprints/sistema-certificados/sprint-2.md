# Sprint 2: Base de Datos y Prisma

## Backend

### Instalación Prisma
- [x] Instalar: `npm install prisma @prisma/client`
- [x] Inicializar: `npx prisma init`
- [x] Configurar `DATABASE_URL` en `.env`

### Migración de BD
- [x] Conectar a PostgreSQL (puerto 5432)
- [x] Crear base de datos: `certificados_db`
- [x] Ejecutar scripts SQL optimizados:
  - [x] `01_schema_optimizado.sql`
  - [x] `02_certificados_usuarios.sql`
  - [x] `03_foreign_keys.sql`
  - [x] `04_indices.sql`
  - [x] `05_triggers_funciones.sql`

### Generar Schema Prisma
- [x] Ejecutar: `npx prisma db pull`
- [x] Revisar `prisma/schema.prisma` generado (37 modelos)
- [x] Ejecutar: `npx prisma generate`
- [x] Verificar cliente Prisma creado
- [x] Verificar nuevas tablas:
  - [x] ConfiguracionInstitucion
  - [x] NivelEducativo
  - [x] InstitucionUsuario
  - [x] MetodoPago
  - [x] PagoDetalle
  - [x] PasarelaPago
  - [x] WebhookPago
  - [x] ConciliacionBancaria
  - [x] ConciliacionDetalle

### Configuración Prisma
- [x] Crear `src/config/database.ts`
- [x] Exportar instancia de PrismaClient
- [x] Configurar singleton pattern
- [x] Manejar desconexión en shutdown

### Repositories Base
- [x] Crear `src/repositories/base.repository.ts`
- [x] Crear `src/repositories/estudiante.repository.ts`
- [x] Crear `src/repositories/usuario.repository.ts`
- [x] Implementar métodos CRUD básicos

### Seeds (Datos Iniciales)
- [x] Crear `prisma/seed.ts` o usar `seeds_bd.sql`
- [x] Insertar configuración de institución (UNA sola)
- [x] Insertar niveles educativos (Inicial, Primaria, Secundaria)
- [x] Insertar años lectivos (2020-2025)
- [x] Insertar grados flexibles (1-10 con nombreCorto)
- [x] Insertar áreas curriculares configurables
- [x] Insertar métodos de pago modernos:
  - [x] Yape
  - [x] Plin
  - [x] POS Visa/Mastercard
  - [x] Efectivo
  - [x] Transferencia Bancaria
  - [x] QR BCP
- [x] Insertar pasarelas de pago (Niubiz, Culqi, MercadoPago, Izipay)
- [x] Insertar usuario admin
- [x] Insertar roles y permisos
- [x] Insertar tipos de solicitud
- [x] Script: `npx prisma db seed` o `psql < seeds_bd.sql`

---

## Testing

### Tests de BD
- [x] Test de conexión a BD
- [x] Tests de repositories (CRUD)
- [x] Tests de transacciones
- [x] Mock de Prisma para tests unitarios

---

## Verificación Final
- [x] BD creada con **37 tablas** 
- [x] **208 índices** creados 
- [x] **24 triggers** funcionando 
- [x] **15+ funciones** creadas 
- [x] Prisma Client generado
- [x] Seeds ejecutados correctamente
- [x] Conexión desde backend funcional
- [x] Repositories probados
- [x] **Sistema multi-institución** configurado con:
  - [x] Asignación automática de `institucion_id`
  - [x] Restricción a UNA institución por instalación
  - [x] Funciones `obtener_institucion_default()`
  - [x] Validaciones de consistencia institucional
