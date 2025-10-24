import { niveleducativo } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Niveles Educativos
 * 
 * Maneja las operaciones CRUD y consultas específicas para niveles educativos
 * Ejemplos: Primaria, Secundaria, Inicial
 */
export class NivelEducativoRepository extends BaseRepository<niveleducativo> {
  constructor() {
    super('niveleducativo');
  }

  /**
   * Buscar nivel educativo por código
   */
  async findByCodigo(codigo: string, institucionId: string): Promise<niveleducativo | null> {
    return this.model.findFirst({
      where: {
        codigo,
        institucion_id: institucionId,
      },
    });
  }

  /**
   * Obtener niveles educativos por institución
   */
  async findByInstitucion(
    institucionId: string,
    options?: {
      activo?: boolean;
      includeGrados?: boolean;
    }
  ): Promise<any[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        ...(options?.activo !== undefined && { activo: options.activo }),
      },
      include: options?.includeGrados
        ? {
            grado: {
              where: { activo: true },
              orderBy: { orden: 'asc' },
            },
          }
        : undefined,
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Obtener niveles educativos activos
   */
  async findActivos(institucionId: string): Promise<niveleducativo[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        activo: true,
      },
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Verificar si existe un nivel educativo por código
   */
  async existsByCodigo(codigo: string, institucionId: string): Promise<boolean> {
    const count = await this.model.count({
      where: {
        codigo,
        institucion_id: institucionId,
      },
    });
    return count > 0;
  }

  /**
   * Obtener nivel con grados asociados
   */
  async findWithGrados(nivelId: string): Promise<any> {
    return this.model.findUnique({
      where: { id: nivelId },
      include: {
        grado: {
          where: { activo: true },
          orderBy: { orden: 'asc' },
        },
      },
    });
  }

  /**
   * Contar niveles educativos por institución
   */
  async countByInstitucion(institucionId: string, activo?: boolean): Promise<number> {
    return this.model.count({
      where: {
        institucion_id: institucionId,
        ...(activo !== undefined && { activo }),
      },
    });
  }
}

export default NivelEducativoRepository;
