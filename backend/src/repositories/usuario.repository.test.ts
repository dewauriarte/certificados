import { UsuarioRepository } from './usuario.repository';
import { connectDatabase, disconnectDatabase } from '../config/database';

describe('UsuarioRepository', () => {
  let repository: UsuarioRepository;
  let testUsuarioId: string;

  beforeAll(async () => {
    await connectDatabase();
    repository = new UsuarioRepository();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('CRUD Operations', () => {
    it('should create a new usuario', async () => {
      const usuario = await repository.create({
        username: 'testuser',
        email: 'test@test.com',
        passwordhash: '$2a$10$test',
        nombres: 'Test',
        apellidos: 'User',
        activo: true
      });

      expect(usuario).toBeDefined();
      expect(usuario.username).toBe('testuser');
      testUsuarioId = usuario.id;
    });

    it('should find usuario by username', async () => {
      const usuario = await repository.findByUsername('testuser');
      expect(usuario).toBeDefined();
      expect(usuario?.email).toBe('test@test.com');
    });

    it('should find usuario by email', async () => {
      const usuario = await repository.findByEmail('test@test.com');
      expect(usuario).toBeDefined();
      expect(usuario?.username).toBe('testuser');
    });

    it('should check if username exists', async () => {
      const exists = await repository.existsByUsername('testuser');
      expect(exists).toBe(true);
    });

    it('should update ultimo acceso', async () => {
      const updated = await repository.updateUltimoAcceso(testUsuarioId);
      expect(updated.ultimoacceso).toBeDefined();
      expect(updated.intentosfallidos).toBe(0);
    });

    it('should increment intentos fallidos', async () => {
      await repository.incrementarIntentosFallidos(testUsuarioId);
      const usuario = await repository.findById(testUsuarioId);
      expect(usuario?.intentosfallidos).toBeGreaterThan(0);
    });

    it('should block usuario', async () => {
      const blocked = await repository.bloquear(testUsuarioId);
      expect(blocked.bloqueado).toBe(true);
      expect(blocked.fechabloqueo).toBeDefined();
    });

    it('should unblock usuario', async () => {
      const unblocked = await repository.desbloquear(testUsuarioId);
      expect(unblocked.bloqueado).toBe(false);
      expect(unblocked.intentosfallidos).toBe(0);
    });

    it('should find usuario with roles', async () => {
      const admin = await repository.findByUsername('admin');
      if (admin) {
        const withRoles = await repository.findWithRoles(admin.id);
        expect(withRoles).toBeDefined();
      }
    });

    it('should delete usuario', async () => {
      await repository.delete(testUsuarioId, false);
      const deleted = await repository.findById(testUsuarioId);
      expect(deleted).toBeNull();
    });
  });
});
