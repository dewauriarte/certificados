import { PrismaClient } from '@prisma/client';

/**
 * Prisma Client Singleton
 * 
 * Configuración del cliente de Prisma con patrón singleton
 * para evitar múltiples instancias de conexión a la base de datos
 */

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// Configuración de logs según el entorno
const logConfig = process.env.NODE_ENV === 'development' 
  ? ['query', 'error', 'warn']
  : ['error'];

// Crear instancia del cliente de Prisma
export const prisma = global.prisma || new PrismaClient({
  log: logConfig as any,
  errorFormat: 'pretty',
});

// En desarrollo, guardar la instancia en global para evitar múltiples conexiones
// durante hot-reload
if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma;
}

/**
 * Conectar a la base de datos
 */
export async function connectDatabase(): Promise<void> {
  try {
    await prisma.$connect();
    console.log('✅ Conectado a la base de datos PostgreSQL');
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error);
    process.exit(1);
  }
}

/**
 * Desconectar de la base de datos
 */
export async function disconnectDatabase(): Promise<void> {
  try {
    await prisma.$disconnect();
    console.log('✅ Desconectado de la base de datos');
  } catch (error) {
    console.error('❌ Error al desconectar de la base de datos:', error);
  }
}

/**
 * Verificar la conexión a la base de datos
 */
export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    console.error('❌ Error al verificar conexión:', error);
    return false;
  }
}

// Manejar señales de terminación para cerrar la conexión correctamente
process.on('SIGINT', async () => {
  await disconnectDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await disconnectDatabase();
  process.exit(0);
});

// Exportar por defecto
export default prisma;
