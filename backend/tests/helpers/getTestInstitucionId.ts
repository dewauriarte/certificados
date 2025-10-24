import { PrismaClient } from '@prisma/client';

/**
 * Helper para obtener el ID de la institución activa para tests
 *
 * IMPORTANTE: Este archivo requiere que la base de datos tenga al menos
 * una institución configurada. Si los tests fallan con "institucion no encontrada",
 * ejecutar:
 *
 * ```bash
 * psql -U postgres -d certificados_db -f bd/seeds_bd.sql
 * ```
 */

let cachedInstitucionId: string | null = null;

export async function getTestInstitucionId(): Promise<string> {
  if (cachedInstitucionId) {
    return cachedInstitucionId;
  }

  const prisma = new PrismaClient();

  try {
    // Buscar la institución activa
    const institucion = await prisma.configuracioninstitucion.findFirst({
      where: { activo: true },
      select: { id: true },
    });

    if (!institucion) {
      throw new Error(
        'No se encontró institución activa. Ejecutar seeds: psql -U postgres -d certificados_db -f bd/seeds_bd.sql'
      );
    }

    cachedInstitucionId = institucion.id;
    return institucion.id;
  } finally {
    await prisma.$disconnect();
  }
}

/**
 * Limpiar el cache (útil en beforeAll/afterAll)
 */
export function clearInstitucionIdCache(): void {
  cachedInstitucionId = null;
}
