# Sprint 2: Base de Datos y Prisma

## Backend

### Instalación Prisma
- [ ] Instalar: `prisma`, `@prisma/client`
- [ ] Inicializar: `npx prisma init`
- [ ] Configurar `DATABASE_URL` (misma BD que sistema)

### Conexión a BD
- [ ] Usar BD `certificados_db` existente
- [ ] Ejecutar: `npx prisma db pull`
- [ ] Generar cliente: `npx prisma generate`

### Configuración
- [ ] Crear `src/config/database.ts`
- [ ] Singleton de PrismaClient
- [ ] Manejo de desconexión

### Repositories
- [ ] `src/repositories/acta.repository.ts`
- [ ] `src/repositories/estudiante.repository.ts`
- [ ] Métodos CRUD básicos

---

## Testing
- [ ] Test conexión a BD
- [ ] Test repositories

---

## Verificación
- [ ] Conexión funciona
- [ ] Puede leer tabla ActaFisica
- [ ] Puede leer Estudiantes
- [ ] Tests pasan
