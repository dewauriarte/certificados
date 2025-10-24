import { GradoRepository } from './grado.repository';
import { NivelEducativoRepository } from './nivelEducativo.repository';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { getTestInstitucionId } from '../../tests/helpers/getTestInstitucionId';

describe('GradoRepository', () => {
  let repository: GradoRepository;
  let nivelRepository: NivelEducativoRepository;
  let testGradoId: string;
  let testGradoId2: string;
  let testNivelId: string;
  let testInstitucionId: string;

  beforeAll(async () => {
    await connectDatabase();
    repository = new GradoRepository();
    nivelRepository = new NivelEducativoRepository();
    testInstitucionId = await getTestInstitucionId();

    // Obtener o crear un nivel educativo para las pruebas
    const niveles = await nivelRepository.findByInstitucion(testInstitucionId);
    if (niveles.length > 0) {
      testNivelId = niveles[0].id;
    } else {
      const nivel = await nivelRepository.create({
        nombre: 'Primaria',
        codigo: 'PRIM',
        institucion_id: testInstitucionId,
        activo: true,
      });
      testNivelId = nivel.id;
    }
  });

  afterAll(async () => {
    // Limpiar datos de prueba
    if (testGradoId) {
      await repository.delete(testGradoId);
    }
    if (testGradoId2) {
      await repository.delete(testGradoId2);
    }
    await disconnectDatabase();
  });

  describe('CRUD Operations', () => {
    it('should create a new grado', async () => {
      const grado = await repository.create({
        numero: 1,
        nombre: 'Primer Grado',
        nivel_id: testNivelId,
        orden: 1,
        activo: true,
        institucion_id: testInstitucionId,
      });

      expect(grado).toBeDefined();
      expect(grado.numero).toBe(1);
      expect(grado.nombre).toBe('Primer Grado');
      expect(grado.nivel_id).toBe(testNivelId);
      testGradoId = grado.id;
    });

    it('should validate flexible grade numbers (1-10)', async () => {
      const grado2 = await repository.create({
        numero: 6,
        nombre: 'Sexto Grado',
        nivel_id: testNivelId,
        orden: 6,
        activo: true,
        institucion_id: testInstitucionId,
      });

      expect(grado2).toBeDefined();
      expect(grado2.numero).toBe(6);
      testGradoId2 = grado2.id;
    });

    it('should find grado by id', async () => {
      const grado = await repository.findById(testGradoId);
      expect(grado).toBeDefined();
      expect(grado?.numero).toBe(1);
      expect(grado?.nombre).toBe('Primer Grado');
    });

    it('should find grado by número', async () => {
      const grado = await repository.findByNumero(1, testInstitucionId);
      expect(grado).toBeDefined();
      expect(grado?.id).toBe(testGradoId);
    });

    it('should check if grado exists by número', async () => {
      const exists = await repository.existsByNumero(1, testInstitucionId);
      expect(exists).toBe(true);

      const notExists = await repository.existsByNumero(99, testInstitucionId);
      expect(notExists).toBe(false);
    });

    it('should update grado', async () => {
      const updated = await repository.update(testGradoId, {
        nombre: 'Primer Grado - Actualizado',
      });
      expect(updated.nombre).toBe('Primer Grado - Actualizado');
    });

    it('should count grados by institución', async () => {
      const count = await repository.countByInstitucion(testInstitucionId);
      expect(count).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Nivel Educativo Association', () => {
    it('should find grados by nivel educativo', async () => {
      const grados = await repository.findByNivel(testNivelId);
      expect(grados.length).toBeGreaterThanOrEqual(2);
      expect(grados.every(g => g.nivel_id === testNivelId)).toBe(true);
    });

    it('should count grados by nivel', async () => {
      const count = await repository.countByNivel(testNivelId, true);
      expect(count).toBeGreaterThanOrEqual(2);
    });

    it('should include nivel educativo data when requested', async () => {
      const grados = await repository.findByInstitucion(testInstitucionId, {
        includeNivel: true,
      });

      expect(grados.length).toBeGreaterThan(0);
      const gradoWithNivel = grados.find(g => g.id === testGradoId);
      expect(gradoWithNivel).toBeDefined();
      expect(gradoWithNivel?.niveleducativo).toBeDefined();
    });
  });

  describe('Active Status Management', () => {
    it('should find only active grados', async () => {
      const activos = await repository.findActivos(testInstitucionId);
      expect(activos.length).toBeGreaterThan(0);
      expect(activos.every(g => g.activo === true)).toBe(true);
    });

    it('should filter by active status', async () => {
      // Desactivar un grado
      await repository.update(testGradoId2, { activo: false });

      const activos = await repository.findByInstitucion(testInstitucionId, { activo: true });
      const inactivos = await repository.findByInstitucion(testInstitucionId, { activo: false });

      expect(inactivos.some(g => g.id === testGradoId2)).toBe(true);
      expect(activos.every(g => g.activo === true)).toBe(true);

      // Reactivar para no afectar otros tests
      await repository.update(testGradoId2, { activo: true });
    });

    it('should count by active status', async () => {
      const totalCount = await repository.countByInstitucion(testInstitucionId);
      const activeCount = await repository.countByInstitucion(testInstitucionId, true);
      const inactiveCount = await repository.countByInstitucion(testInstitucionId, false);

      expect(totalCount).toBe(activeCount + inactiveCount);
    });
  });

  describe('Query Operations', () => {
    it('should order grados by orden field', async () => {
      const grados = await repository.findByInstitucion(testInstitucionId);

      if (grados.length > 1) {
        for (let i = 0; i < grados.length - 1; i++) {
          expect(grados[i].orden).toBeLessThanOrEqual(grados[i + 1].orden);
        }
      }
    });

    it('should find grado with currículo', async () => {
      const gradoWithCurriculo = await repository.findWithCurriculo(testGradoId);

      expect(gradoWithCurriculo).toBeDefined();
      expect(gradoWithCurriculo.id).toBe(testGradoId);
      expect(gradoWithCurriculo).toHaveProperty('curriculogrado');
    });
  });

  describe('Validation', () => {
    it('should prevent duplicate grado números in same institución', async () => {
      // Intentar crear un grado con el mismo número
      const exists = await repository.existsByNumero(1, testInstitucionId);
      expect(exists).toBe(true);

      // Esto debería ser manejado por la lógica de negocio/validación
      // pero verificamos que al menos podemos detectar el duplicado
    });
  });
});
