# Tests Backend - Sistema de Certificados

## Prerequisitos

Antes de ejecutar los tests, asegúrate de que la base de datos PostgreSQL esté configurada correctamente:

### 1. Base de datos de pruebas

Los tests utilizan la base de datos configurada en `.env`. Para evitar conflictos con datos de producción, considera usar una base de datos separada para testing.

```bash
# En .env
DATABASE_URL="postgresql://postgres:password@localhost:5432/certificados_test_db"
```

### 2. Ejecutar migraciones y seeds

```bash
# Desde el directorio bd/
psql -U postgres -d certificados_test_db -f EJECUTAR_TODO.sql
psql -U postgres -d certificados_test_db -f seeds_bd.sql
```

## Ejecutar Tests

```bash
# Todos los tests
npm test

# Tests específicos
npm test -- anioLectivo.repository.test.ts
npm test -- grado.repository.test.ts
npm test -- areaCurricular.repository.test.ts
npm test -- curriculoGrado.repository.test.ts

# Con coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## Estructura de Tests

### Tests de Repositorio

Los tests de repositorio verifican las operaciones CRUD y consultas específicas:

- **anioLectivo.repository.test.ts**: CRUD de años lectivos y validación de año activo único
- **grado.repository.test.ts**: CRUD de grados y asociación con niveles educativos
- **areaCurricular.repository.test.ts**: CRUD de áreas curriculares y competencias transversales
- **curriculoGrado.repository.test.ts**: Asignación de áreas a grados y validación de duplicados

### Datos de Prueba

Los tests utilizan:
- El ID de la institución activa obtenido automáticamente con `getTestInstitucionId()`
- Datos de prueba creados en `beforeAll` y limpiados en `afterAll`
- Transacciones para evitar efectos secundarios entre tests

#### Helper getTestInstitucionId()

Los tests ahora usan un helper ubicado en `tests/helpers/getTestInstitucionId.ts` que:
- Busca automáticamente la institución activa en la BD
- Cachea el resultado para mejorar performance
- Lanza error claro si no encuentra institución (pidiendo ejecutar seeds)

## Notas Importantes

1. **Aislamiento**: Cada test suite crea y limpia sus propios datos
2. **Orden**: Los tests pueden ejecutarse en cualquier orden
3. **Base de datos**: Los tests requieren conexión real a PostgreSQL (no mocks)
4. **Institución**: Se usa el ID de la institución creada en seeds

## Troubleshooting

### Error: Foreign key constraint violated

```
Foreign key constraint violated on the (not available)
```

**Solución**: Verifica que los seeds estén cargados y que `testInstitucionId` exista en `ConfiguracionInstitucion`.

### Error: Invalid institucion_id

**Solución**: Ejecuta los seeds de la base de datos:
```bash
psql -U postgres -d certificados_test_db -f bd/seeds_bd.sql
```

### Tests fallan por timeout

**Solución**: Aumenta el timeout en jest.config.js:
```javascript
testTimeout: 30000, // 30 segundos
```
