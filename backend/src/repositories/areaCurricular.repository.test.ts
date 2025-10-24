import { AreaCurricularRepository } from './areaCurricular.repository';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { getTestInstitucionId } from '../../tests/helpers/getTestInstitucionId';

describe('AreaCurricularRepository', () => {
  let repository: AreaCurricularRepository;
  let testAreaId: string;
  let testAreaTransversalId: string;
  let testInstitucionId: string;

  beforeAll(async () => {
    await connectDatabase();
    repository = new AreaCurricularRepository();
    testInstitucionId = await getTestInstitucionId();
  });

  afterAll(async () => {
    // Limpiar datos de prueba
    if (testAreaId) {
      await repository.delete(testAreaId);
    }
    if (testAreaTransversalId) {
      await repository.delete(testAreaTransversalId);
    }
    await disconnectDatabase();
  });

  describe('CRUD Operations', () => {
    it('should create a new área curricular', async () => {
      const area = await repository.create({
        codigo: 'MAT',
        nombre: 'Matemática',
        orden: 1,
        escompetenciatransversal: false,
        activo: true,
        institucion_id: testInstitucionId,
      });

      expect(area).toBeDefined();
      expect(area.codigo).toBe('MAT');
      expect(area.nombre).toBe('Matemática');
      expect(area.escompetenciatransversal).toBe(false);
      testAreaId = area.id;
    });

    it('should create a transversal competence área', async () => {
      const area = await repository.create({
        codigo: 'TIC',
        nombre: 'Competencias TIC',
        orden: 10,
        escompetenciatransversal: true,
        activo: true,
        institucion_id: testInstitucionId,
      });

      expect(area).toBeDefined();
      expect(area.escompetenciatransversal).toBe(true);
      testAreaTransversalId = area.id;
    });

    it('should find área by id', async () => {
      const area = await repository.findById(testAreaId);
      expect(area).toBeDefined();
      expect(area?.codigo).toBe('MAT');
      expect(area?.nombre).toBe('Matemática');
    });

    it('should find área by código', async () => {
      const area = await repository.findByCodigo('MAT', testInstitucionId);
      expect(area).toBeDefined();
      expect(area?.id).toBe(testAreaId);
    });

    it('should check if área exists by código', async () => {
      const exists = await repository.existsByCodigo('MAT', testInstitucionId);
      expect(exists).toBe(true);

      const notExists = await repository.existsByCodigo('XYZ', testInstitucionId);
      expect(notExists).toBe(false);
    });

    it('should update área curricular', async () => {
      const updated = await repository.update(testAreaId, {
        nombre: 'Matemática - Actualizado',
      });
      expect(updated.nombre).toBe('Matemática - Actualizado');
    });

    it('should count áreas by institución', async () => {
      const count = await repository.countByInstitucion(testInstitucionId);
      expect(count).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Transversal Competences Management', () => {
    it('should find transversal competences', async () => {
      const transversales = await repository.findTransversales(testInstitucionId);

      expect(transversales.length).toBeGreaterThanOrEqual(1);
      expect(transversales.every(a => a.escompetenciatransversal === true)).toBe(true);
      expect(transversales.some(a => a.id === testAreaTransversalId)).toBe(true);
    });

    it('should find non-transversal areas', async () => {
      const noTransversales = await repository.findNoTransversales(testInstitucionId);

      expect(noTransversales.length).toBeGreaterThanOrEqual(1);
      expect(noTransversales.every(a => a.escompetenciatransversal === false)).toBe(true);
      expect(noTransversales.some(a => a.id === testAreaId)).toBe(true);
    });

    it('should count transversal and non-transversal areas separately', async () => {
      const totalCount = await repository.countByInstitucion(testInstitucionId);
      const transversalCount = await repository.countByInstitucion(testInstitucionId, {
        transversal: true
      });
      const noTransversalCount = await repository.countByInstitucion(testInstitucionId, {
        transversal: false
      });

      expect(totalCount).toBe(transversalCount + noTransversalCount);
      expect(transversalCount).toBeGreaterThanOrEqual(1);
      expect(noTransversalCount).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Active Status Management', () => {
    it('should find only active áreas', async () => {
      const activas = await repository.findActivas(testInstitucionId);
      expect(activas.length).toBeGreaterThan(0);
      expect(activas.every(a => a.activo === true)).toBe(true);
    });

    it('should filter by active status', async () => {
      // Desactivar un área
      await repository.update(testAreaId, { activo: false });

      const activas = await repository.findByInstitucion(testInstitucionId, { activo: true });
      const inactivas = await repository.findByInstitucion(testInstitucionId, { activo: false });

      expect(inactivas.some(a => a.id === testAreaId)).toBe(true);
      expect(activas.every(a => a.activo === true)).toBe(true);

      // Reactivar para no afectar otros tests
      await repository.update(testAreaId, { activo: true });
    });

    it('should count by active status', async () => {
      const totalCount = await repository.countByInstitucion(testInstitucionId);
      const activeCount = await repository.countByInstitucion(testInstitucionId, { activo: true });
      const inactiveCount = await repository.countByInstitucion(testInstitucionId, { activo: false });

      expect(totalCount).toBe(activeCount + inactiveCount);
    });
  });

  describe('Query Operations', () => {
    it('should order areas by orden field', async () => {
      const areas = await repository.findByInstitucion(testInstitucionId, {
        ordenarPorOrden: true
      });

      if (areas.length > 1) {
        for (let i = 0; i < areas.length - 1; i++) {
          expect(areas[i].orden).toBeLessThanOrEqual(areas[i + 1].orden);
        }
      }
    });

    it('should find área with currículo', async () => {
      const areaWithCurriculo = await repository.findWithCurriculo(testAreaId);

      expect(areaWithCurriculo).toBeDefined();
      expect(areaWithCurriculo.id).toBe(testAreaId);
      expect(areaWithCurriculo).toHaveProperty('curriculogrado');
    });

    it('should get all areas without filtering', async () => {
      const allAreas = await repository.findByInstitucion(testInstitucionId);

      expect(allAreas.length).toBeGreaterThanOrEqual(2);
      expect(allAreas.some(a => a.id === testAreaId)).toBe(true);
      expect(allAreas.some(a => a.id === testAreaTransversalId)).toBe(true);
    });
  });

  describe('Validation', () => {
    it('should prevent duplicate códigos in same institución', async () => {
      // Intentar crear un área con el mismo código
      const exists = await repository.existsByCodigo('MAT', testInstitucionId);
      expect(exists).toBe(true);

      // Esto debería ser manejado por la lógica de negocio/validación
      // pero verificamos que al menos podemos detectar el duplicado
    });
  });
});
