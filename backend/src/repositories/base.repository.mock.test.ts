import { BaseRepository } from './base.repository';

// Mock simple para unit tests
const mockModel = {
  findUnique: jest.fn(),
  findFirst: jest.fn(),
  findMany: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  deleteMany: jest.fn(),
  count: jest.fn(),
  upsert: jest.fn()
};

class TestRepository extends BaseRepository<any> {
  constructor() {
    super('usuario');
    // Inyectar mock
    (this as any)._model = mockModel;
  }
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('BaseRepository with Prisma Mock', () => {
  let repository: TestRepository;

  beforeEach(() => {
    repository = new TestRepository();
  });

  it('should find by id using mock', async () => {
    const mockUsuario = {
      id: '123',
      username: 'test',
      email: 'test@test.com',
      passwordhash: 'hash',
      activo: true
    };

    mockModel.findUnique.mockResolvedValue(mockUsuario);

    const result = await repository.findById('123');
    expect(result).toEqual(mockUsuario);
    expect(mockModel.findUnique).toHaveBeenCalledWith({
      where: { id: '123' }
    });
  });

  it('should create using mock', async () => {
    const newUsuario = {
      username: 'newuser',
      email: 'new@test.com',
      passwordhash: 'hash'
    };

    const createdUsuario = {
      id: '456',
      ...newUsuario,
      activo: true
    };

    mockModel.create.mockResolvedValue(createdUsuario);

    const result = await repository.create(newUsuario);
    expect(result).toEqual(createdUsuario);
    expect(mockModel.create).toHaveBeenCalledWith({
      data: newUsuario
    });
  });

  it('should update using mock', async () => {
    const updateData = { email: 'updated@test.com' };
    const updatedUsuario = {
      id: '123',
      username: 'test',
      email: 'updated@test.com',
      passwordhash: 'hash',
      activo: true
    };

    mockModel.update.mockResolvedValue(updatedUsuario);

    const result = await repository.update('123', updateData);
    expect(result).toEqual(updatedUsuario);
    expect(mockModel.update).toHaveBeenCalledWith({
      where: { id: '123' },
      data: updateData
    });
  });

  it('should delete using mock (soft)', async () => {
    const deletedUsuario = {
      id: '123',
      username: 'test',
      email: 'test@test.com',
      passwordhash: 'hash',
      activo: false
    };

    mockModel.update.mockResolvedValue(deletedUsuario);

    const result = await repository.delete('123', true);
    expect(result.activo).toBe(false);
  });

  it('should count using mock', async () => {
    mockModel.count.mockResolvedValue(5);

    const result = await repository.count({ activo: true });
    expect(result).toBe(5);
    expect(mockModel.count).toHaveBeenCalledWith({
      where: { activo: true }
    });
  });

  it('should check exists using mock', async () => {
    mockModel.count.mockResolvedValue(1);

    const result = await repository.exists({ username: 'test' });
    expect(result).toBe(true);
  });

  it('should find many using mock', async () => {
    const mockUsuarios = [
      { id: '1', username: 'user1', email: 'user1@test.com' },
      { id: '2', username: 'user2', email: 'user2@test.com' }
    ];

    mockModel.findMany.mockResolvedValue(mockUsuarios);

    const result = await repository.findMany({ activo: true });
    expect(result).toEqual(mockUsuarios);
    expect(result.length).toBe(2);
  });
});
