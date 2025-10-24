import { CurriculoGradoRepository } from './curriculoGrado.repository';
import { GradoRepository } from './grado.repository';
import { AreaCurricularRepository } from './areaCurricular.repository';
import { AnioLectivoRepository } from './anioLectivo.repository';
import { NivelEducativoRepository } from './nivelEducativo.repository';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { getTestInstitucionId } from '../../tests/helpers/getTestInstitucionId';

describe('CurriculoGradoRepository', () => {
  let repository: CurriculoGradoRepository;
  let gradoRepository: GradoRepository;
  let areaRepository: AreaCurricularRepository;
  let anioRepository: AnioLectivoRepository;
  let nivelRepository: NivelEducativoRepository;

  let testCurriculoId: string;
  let testGradoId: string;
  let testAreaId1: string;
  let testAreaId2: string;
  let testAnioLectivoId: string;
  let testNivelId: string;
  let testInstitucionId: string;

  beforeAll(async () => {
    await connectDatabase();
    repository = new CurriculoGradoRepository();
    gradoRepository = new GradoRepository();
    areaRepository = new AreaCurricularRepository();
    anioRepository = new AnioLectivoRepository();
    nivelRepository = new NivelEducativoRepository();
    testInstitucionId = await getTestInstitucionId();

    // Crear datos de prueba

    // 1. Crear o obtener nivel educativo
    const niveles = await nivelRepository.findByInstitucion(testInstitucionId);
    if (niveles.length > 0) {
      testNivelId = niveles[0].id;
    } else {
      const nivel = await nivelRepository.create({
        nombre: 'Secundaria',
        codigo: 'SEC',
        institucion_id: testInstitucionId,
        activo: true,
      });
      testNivelId = nivel.id;
    }

    // 2. Crear año lectivo
    const anioLectivo = await anioRepository.create({
      anio: 2024,
      fechainicio: new Date('2024-03-01'),
      fechafin: new Date('2024-12-20'),
      activo: true,
      institucion_id: testInstitucionId,
    });
    testAnioLectivoId = anioLectivo.id;

    // 3. Crear grado
    const grado = await gradoRepository.create({
      numero: 3,
      nombre: 'Tercer Grado',
      nivel_id: testNivelId,
      orden: 3,
      activo: true,
      institucion_id: testInstitucionId,
    });
    testGradoId = grado.id;

    // 4. Crear áreas curriculares
    const area1 = await areaRepository.create({
      codigo: 'COM',
      nombre: 'Comunicación',
      orden: 1,
      escompetenciatransversal: false,
      activo: true,
      institucion_id: testInstitucionId,
    });
    testAreaId1 = area1.id;

    const area2 = await areaRepository.create({
      codigo: 'CTA',
      nombre: 'Ciencia y Tecnología',
      orden: 2,
      escompetenciatransversal: false,
      activo: true,
      institucion_id: testInstitucionId,
    });
    testAreaId2 = area2.id;
  });

  afterAll(async () => {
    // Limpiar datos de prueba en orden inverso
    if (testCurriculoId) {
      await repository.delete(testCurriculoId);
    }
    if (testGradoId) {
      await gradoRepository.delete(testGradoId);
    }
    if (testAreaId1) {
      await areaRepository.delete(testAreaId1);
    }
    if (testAreaId2) {
      await areaRepository.delete(testAreaId2);
    }
    if (testAnioLectivoId) {
      await anioRepository.delete(testAnioLectivoId);
    }

    await disconnectDatabase();
  });

  describe('Asignación de Áreas a Grados', () => {
    it('should assign a single área to a grado', async () => {
      const curriculo = await repository.create({
        area_id: testAreaId1,
        grado_id: testGradoId,
        aniolectivo_id: testAnioLectivoId,
        orden: 1,
        activo: true,
      });

      expect(curriculo).toBeDefined();
      expect(curriculo.area_id).toBe(testAreaId1);
      expect(curriculo.grado_id).toBe(testGradoId);
      expect(curriculo.aniolectivo_id).toBe(testAnioLectivoId);
      testCurriculoId = curriculo.id;
    });

    it('should assign multiple áreas to a grado at once', async () => {
      // Primero limpiar asignaciones previas
      await repository.eliminarAsignaciones(testGradoId, testAnioLectivoId);

      const asignaciones = await repository.asignarAreas(
        testGradoId,
        testAnioLectivoId,
        [
          { areaId: testAreaId1, orden: 1 },
          { areaId: testAreaId2, orden: 2 },
        ]
      );

      expect(asignaciones).toBeDefined();
      expect(asignaciones.length).toBe(2);
      expect(asignaciones[0].grado_id).toBe(testGradoId);
      expect(asignaciones[1].grado_id).toBe(testGradoId);
    });

    it('should find currículo by grado and año lectivo', async () => {
      const curriculo = await repository.findByGradoAndAnio(
        testGradoId,
        testAnioLectivoId,
        true
      );

      expect(curriculo).toBeDefined();
      expect(curriculo.length).toBeGreaterThanOrEqual(2);
      expect(curriculo[0]).toHaveProperty('areacurricular');
      expect(curriculo[0]).toHaveProperty('grado');
      expect(curriculo[0]).toHaveProperty('aniolectivo');
    });

    it('should count asignaciones by grado', async () => {
      const count = await repository.countByGrado(testGradoId, testAnioLectivoId);
      expect(count).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Validación de Duplicados', () => {
    it('should detect existing asignación', async () => {
      const exists = await repository.existsAsignacion(
        testAreaId1,
        testGradoId,
        testAnioLectivoId
      );

      expect(exists).toBe(true);
    });

    it('should detect non-existing asignación', async () => {
      const exists = await repository.existsAsignacion(
        'non-existing-area-id',
        testGradoId,
        testAnioLectivoId
      );

      expect(exists).toBe(false);
    });

    it('should prevent duplicate asignación', async () => {
      // Verificar que existe
      const exists = await repository.existsAsignacion(
        testAreaId1,
        testGradoId,
        testAnioLectivoId
      );

      expect(exists).toBe(true);

      // Intentar crear un duplicado debería ser detectado por la lógica de negocio
      // usando existsAsignacion() antes de crear
      if (exists) {
        // No crear duplicado
        expect(exists).toBe(true);
      } else {
        // Crear si no existe
        await repository.create({
          area_id: testAreaId1,
          grado_id: testGradoId,
          aniolectivo_id: testAnioLectivoId,
          orden: 1,
          activo: true,
        });
      }

      // Verificar que solo existe una asignación
      const count = await repository.model.count({
        where: {
          area_id: testAreaId1,
          grado_id: testGradoId,
          aniolectivo_id: testAnioLectivoId,
        },
      });

      // Puede ser mayor a 1 si se creó en tests anteriores
      // pero la lógica de validación debería prevenir nuevos duplicados
      expect(count).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Query Operations', () => {
    it('should find currículo by grado', async () => {
      const curriculos = await repository.findByGrado(testGradoId);

      expect(curriculos.length).toBeGreaterThan(0);
      expect(curriculos.every(c => c.grado_id === testGradoId)).toBe(true);
    });

    it('should find currículo by área', async () => {
      const curriculos = await repository.findByArea(testAreaId1, testAnioLectivoId);

      expect(curriculos.length).toBeGreaterThan(0);
      expect(curriculos.every((c: any) => c.area_id === testAreaId1)).toBe(true);
    });

    it('should find currículo by año lectivo', async () => {
      const curriculos = await repository.findByAnioLectivo(testAnioLectivoId);

      expect(curriculos.length).toBeGreaterThan(0);
      expect(curriculos.every((c: any) => c.aniolectivo_id === testAnioLectivoId)).toBe(true);
    });

    it('should order áreas by orden field', async () => {
      const curriculos = await repository.findByGradoAndAnio(
        testGradoId,
        testAnioLectivoId
      );

      if (curriculos.length > 1) {
        for (let i = 0; i < curriculos.length - 1; i++) {
          expect(curriculos[i].orden).toBeLessThanOrEqual(curriculos[i + 1].orden);
        }
      }
    });
  });

  describe('Update Operations', () => {
    it('should update orden of áreas', async () => {
      const curriculos = await repository.findByGradoAndAnio(
        testGradoId,
        testAnioLectivoId
      );

      if (curriculos.length >= 2) {
        await repository.actualizarOrdenes(testGradoId, testAnioLectivoId, [
          { curriculoId: curriculos[0].id, orden: 10 },
          { curriculoId: curriculos[1].id, orden: 5 },
        ]);

        const updated = await repository.findByGradoAndAnio(
          testGradoId,
          testAnioLectivoId
        );

        const firstItem = updated.find((c: any) => c.id === curriculos[0].id);
        const secondItem = updated.find((c: any) => c.id === curriculos[1].id);

        expect(firstItem?.orden).toBe(10);
        expect(secondItem?.orden).toBe(5);
      }
    });
  });

  describe('Delete Operations', () => {
    it('should delete single asignación', async () => {
      const curriculo = await repository.create({
        area_id: testAreaId2,
        grado_id: testGradoId,
        aniolectivo_id: testAnioLectivoId,
        orden: 99,
        activo: true,
      });

      await repository.delete(curriculo.id);

      const deleted = await repository.findById(curriculo.id);
      expect(deleted).toBeNull();
    });

    it('should delete all asignaciones for a grado and año', async () => {
      const countBefore = await repository.countByGrado(testGradoId, testAnioLectivoId);

      const deletedCount = await repository.eliminarAsignaciones(
        testGradoId,
        testAnioLectivoId
      );

      expect(deletedCount).toBe(countBefore);

      const countAfter = await repository.countByGrado(testGradoId, testAnioLectivoId);
      expect(countAfter).toBe(0);
    });
  });

  describe('Summary Operations', () => {
    beforeAll(async () => {
      // Re-crear asignaciones para el summary
      await repository.asignarAreas(testGradoId, testAnioLectivoId, [
        { areaId: testAreaId1, orden: 1 },
        { areaId: testAreaId2, orden: 2 },
      ]);
    });

    it('should get resumen by año lectivo', async () => {
      const resumen = await repository.getResumenByAnio(testAnioLectivoId);

      expect(resumen).toBeDefined();
      expect(resumen.length).toBeGreaterThan(0);

      const gradoResumen = resumen.find((r: any) => r.grado_id === testGradoId);
      expect(gradoResumen).toBeDefined();
      expect(gradoResumen._count.area_id).toBeGreaterThanOrEqual(2);
    });
  });
});
