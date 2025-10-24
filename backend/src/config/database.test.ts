import { checkDatabaseConnection, connectDatabase, disconnectDatabase } from './database';

describe('Database Connection', () => {
  beforeAll(async () => {
    await connectDatabase();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it('should connect to database successfully', async () => {
    const isConnected = await checkDatabaseConnection();
    expect(isConnected).toBe(true);
  });

  it('should execute a simple query', async () => {
    const result = await checkDatabaseConnection();
    expect(result).toBeDefined();
  });
});
