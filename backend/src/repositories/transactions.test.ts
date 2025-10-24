import { EstudianteRepository } from './estudiante.repository';
import { UsuarioRepository } from './usuario.repository';
import { connectDatabase, disconnectDatabase, prisma } from '../config/database';

describe('Transaction Tests', () => {
  let estudianteRepo: EstudianteRepository;
  let usuarioRepo: UsuarioRepository;

  beforeAll(async () => {
    await connectDatabase();
    estudianteRepo = new EstudianteRepository();
    usuarioRepo = new UsuarioRepository();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it('should commit transaction on success', async () => {
    const result = await prisma.$transaction(async (tx) => {
      const estudiante = await tx.estudiante.create({
        data: {
          dni: '88888888',
          apellidopaterno: 'TRANS',
          apellidomaterno: 'TEST',
          nombres: 'COMMIT',
          fechanacimiento: new Date('2005-01-01'),
          sexo: 'H',
          estado: 'ACTIVO'
        }
      });

      const usuario = await tx.usuario.create({
        data: {
          username: 'transtest',
          email: 'trans@test.com',
          passwordhash: '$2a$10$test',
          activo: true
        }
      });

      return { estudiante, usuario };
    });

    expect(result.estudiante).toBeDefined();
    expect(result.usuario).toBeDefined();

    // Verificar que se guardaron
    const estudiante = await estudianteRepo.findByDNIGlobal('88888888');
    const usuario = await usuarioRepo.findByUsername('transtest');
    expect(estudiante).toBeDefined();
    expect(usuario).toBeDefined();

    // Limpiar
    if (estudiante) await estudianteRepo.delete(estudiante.id, false);
    if (usuario) await usuarioRepo.delete(usuario.id, false);
  });

  it('should rollback transaction on error', async () => {
    try {
      await prisma.$transaction(async (tx) => {
        await tx.estudiante.create({
          data: {
            dni: '99999999',
            apellidopaterno: 'ROLLBACK',
            apellidomaterno: 'TEST',
            nombres: 'ERROR',
            fechanacimiento: new Date('2005-01-01'),
            sexo: 'H',
            estado: 'ACTIVO'
          }
        });

        // Forzar error con username duplicado
        await tx.usuario.create({
          data: {
            username: 'admin', // Ya existe
            email: 'error@test.com',
            passwordhash: '$2a$10$test'
          }
        });
      });
    } catch (error) {
      // Error esperado
    }

    // Verificar que NO se guardó el estudiante (rollback)
    const estudiante = await estudianteRepo.findByDNIGlobal('99999999');
    expect(estudiante).toBeNull();
  });

  it('should handle nested transactions', async () => {
    const result = await estudianteRepo.transaction(async (tx) => {
      const estudiante = await tx.estudiante.create({
        data: {
          dni: '66666666',
          apellidopaterno: 'NESTED',
          apellidomaterno: 'TRANS',
          nombres: 'TEST',
          fechanacimiento: new Date('2005-01-01'),
          sexo: 'H',
          estado: 'ACTIVO'
        }
      });

      return estudiante;
    });

    expect(result).toBeDefined();
    expect(result.dni).toBe('66666666');

    // Limpiar
    await estudianteRepo.delete(result.id, false);
  });
});
