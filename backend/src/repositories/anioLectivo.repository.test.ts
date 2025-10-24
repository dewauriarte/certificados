import { AnioLectivoRepository } from './anioLectivo.repository';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { getTestInstitucionId } from '../../tests/helpers/getTestInstitucionId';

describe('AnioLectivoRepository', () => {
  let repository: AnioLectivoRepository;
  let testAnioLectivoId: string;
  let testAnioLectivoId2: string;
  let testInstitucionId: string;

  beforeAll(async () => {
    await connectDatabase();
    repository = new AnioLectivoRepository();
    testInstitucionId = await getTestInstitucionId();
  });

  afterAll(async () => {
    // Limpiar datos de prueba
    if (testAnioLectivoId) {
      await repository.delete(testAnioLectivoId);
    }
    if (testAnioLectivoId2) {
      await repository.delete(testAnioLectivoId2);
    }
    await disconnectDatabase();
  });

  describe('CRUD Operations', () => {
    it('should create a new año lectivo', async () => {
      const anioLectivo = await repository.create({
        anio: 2025,
        fechainicio: new Date('2025-03-01'),
        fechafin: new Date('2025-12-20'),
        activo: false,
        institucion_id: testInstitucionId,
      });

      expect(anioLectivo).toBeDefined();
      expect(anioLectivo.anio).toBe(2025);
      expect(anioLectivo.activo).toBe(false);
      testAnioLectivoId = anioLectivo.id;
    });

    it('should find año lectivo by id', async () => {
      const anioLectivo = await repository.findById(testAnioLectivoId);
      expect(anioLectivo).toBeDefined();
      expect(anioLectivo?.anio).toBe(2025);
    });

    it('should find año lectivo by año', async () => {
      const anioLectivo = await repository.findByAnio(2025, testInstitucionId);
      expect(anioLectivo).toBeDefined();
      expect(anioLectivo?.id).toBe(testAnioLectivoId);
    });

    it('should check if año exists', async () => {
      const exists = await repository.existsByAnio(2025, testInstitucionId);
      expect(exists).toBe(true);

      const notExists = await repository.existsByAnio(2099, testInstitucionId);
      expect(notExists).toBe(false);
    });

    it('should update año lectivo', async () => {
      const updated = await repository.update(testAnioLectivoId, {
        fechafin: new Date('2025-12-25'),
      });
      expect(updated.fechafin).toEqual(new Date('2025-12-25'));
    });

    it('should count años lectivos by institución', async () => {
      const count = await repository.countByInstitucion(testInstitucionId);
      expect(count).toBeGreaterThan(0);
    });
  });

  describe('Active Year Management', () => {
    beforeAll(async () => {
      // Crear un segundo año lectivo para probar la funcionalidad de activación
      const anioLectivo2 = await repository.create({
        anio: 2026,
        fechainicio: new Date('2026-03-01'),
        fechafin: new Date('2026-12-20'),
        activo: false,
        institucion_id: testInstitucionId,
      });
      testAnioLectivoId2 = anioLectivo2.id;
    });

    it('should set a year as active', async () => {
      const activated = await repository.setActivo(testAnioLectivoId, testInstitucionId);
      expect(activated.activo).toBe(true);
      expect(activated.id).toBe(testAnioLectivoId);
    });

    it('should have only one active year', async () => {
      // Activar el primer año
      await repository.setActivo(testAnioLectivoId, testInstitucionId);

      // Activar el segundo año
      await repository.setActivo(testAnioLectivoId2, testInstitucionId);

      // Verificar que solo el segundo está activo
      const anio1 = await repository.findById(testAnioLectivoId);
      const anio2 = await repository.findById(testAnioLectivoId2);

      expect(anio1?.activo).toBe(false);
      expect(anio2?.activo).toBe(true);

      // Verificar que solo hay un año activo
      const countActivos = await repository.countByInstitucion(testInstitucionId, true);
      expect(countActivos).toBe(1);
    });

    it('should find the active year', async () => {
      const activo = await repository.findActivo(testInstitucionId);
      expect(activo).toBeDefined();
      expect(activo?.activo).toBe(true);
      expect(activo?.id).toBe(testAnioLectivoId2);
    });

    it('should filter by active status', async () => {
      const activos = await repository.findByInstitucion(testInstitucionId, { activo: true });
      const inactivos = await repository.findByInstitucion(testInstitucionId, { activo: false });

      expect(activos.length).toBe(1);
      expect(inactivos.length).toBeGreaterThanOrEqual(1);
      expect(activos[0].activo).toBe(true);
      inactivos.forEach(a => expect(a.activo).toBe(false));
    });
  });

  describe('Query Operations', () => {
    it('should find años by institución with ordering', async () => {
      const asc = await repository.findByInstitucion(testInstitucionId, { ordenDesc: false });
      const desc = await repository.findByInstitucion(testInstitucionId, { ordenDesc: true });

      expect(asc.length).toBeGreaterThan(0);
      expect(desc.length).toBeGreaterThan(0);

      // Verificar ordenamiento
      if (asc.length > 1) {
        expect(asc[0].anio).toBeLessThanOrEqual(asc[1].anio);
      }
      if (desc.length > 1) {
        expect(desc[0].anio).toBeGreaterThanOrEqual(desc[1].anio);
      }
    });

    it('should find años in date range', async () => {
      const result = await repository.findInRange(
        testInstitucionId,
        new Date('2025-01-01'),
        new Date('2026-12-31')
      );

      expect(result.length).toBeGreaterThan(0);
      expect(result.some(a => a.id === testAnioLectivoId)).toBe(true);
      expect(result.some(a => a.id === testAnioLectivoId2)).toBe(true);
    });
  });
});
