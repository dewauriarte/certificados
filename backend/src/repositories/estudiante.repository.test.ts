import { EstudianteRepository } from './estudiante.repository';
import { connectDatabase, disconnectDatabase } from '../config/database';

describe('EstudianteRepository', () => {
  let repository: EstudianteRepository;
  let testEstudianteId: string;
  const testInstitucionId = '08747510-71bf-4910-99ee-4557b0370983'; // ID de la institución de seeds

  beforeAll(async () => {
    await connectDatabase();
    repository = new EstudianteRepository();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('CRUD Operations', () => {
    it('should create a new estudiante', async () => {
      const estudiante = await repository.create({
        dni: '77777777',
        apellidopaterno: 'TEST',
        apellidomaterno: 'REPOSITORY',
        nombres: 'JUAN CARLOS',
        fechanacimiento: new Date('2005-01-01'),
        sexo: 'H',
        estado: 'ACTIVO'
      });

      expect(estudiante).toBeDefined();
      expect(estudiante.dni).toBe('77777777');
      testEstudianteId = estudiante.id;
    });

    it('should find estudiante by id', async () => {
      const estudiante = await repository.findById(testEstudianteId);
      expect(estudiante).toBeDefined();
      expect(estudiante?.dni).toBe('77777777');
    });

    it('should find estudiante by DNI', async () => {
      const estudiante = await repository.findByDNI('77777777', testInstitucionId);
      expect(estudiante).toBeDefined();
      expect(estudiante?.nombres).toBe('JUAN CARLOS');
    });

    it('should update estudiante', async () => {
      const updated = await repository.update(testEstudianteId, {
        telefono: '987654321'
      });
      expect(updated.telefono).toBe('987654321');
    });

    it('should search estudiantes by name', async () => {
      const results = await repository.searchByName('JUAN', testInstitucionId);
      expect(results.length).toBeGreaterThan(0);
    });

    it('should count estudiantes', async () => {
      const count = await repository.countByInstitucion(testInstitucionId);
      expect(count).toBeGreaterThan(0);
    });

    it('should delete estudiante (soft)', async () => {
      const deleted = await repository.delete(testEstudianteId, true);
      expect(deleted.estado).not.toBe('ACTIVO');
    });
  });
});
