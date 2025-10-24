import { grado } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Grados
 * 
 * Maneja las operaciones CRUD y consultas específicas para grados
 * Los grados son flexibles (1-10) y se asocian con niveles educativos
 */
export class GradoRepository extends BaseRepository<grado> {
  constructor() {
    super('grado');
  }

  /**
   * Buscar grado por número
   */
  async findByNumero(numero: number, institucionId: string): Promise<grado | null> {
    return this.model.findFirst({
      where: {
        numero,
        institucion_id: institucionId,
      },
    });
  }

  /**
   * Buscar grados por nivel educativo
   */
  async findByNivel(nivelId: string, includeInactivos: boolean = false): Promise<grado[]> {
    return this.model.findMany({
      where: {
        nivel_id: nivelId,
        ...(includeInactivos ? {} : { activo: true }),
      },
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Obtener grados por institución
   */
  async findByInstitucion(
    institucionId: string,
    options?: {
      activo?: boolean;
      includeNivel?: boolean;
    }
  ): Promise<any[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        ...(options?.activo !== undefined && { activo: options.activo }),
      },
      include: options?.includeNivel
        ? {
            niveleducativo: true,
          }
        : undefined,
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Obtener grados activos
   */
  async findActivos(institucionId: string): Promise<grado[]> {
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
   * Verificar si existe un grado por número
   */
  async existsByNumero(numero: number, institucionId: string): Promise<boolean> {
    const count = await this.model.count({
      where: {
        numero,
        institucion_id: institucionId,
      },
    });
    return count > 0;
  }

  /**
   * Obtener grado con currículo asignado
   */
  async findWithCurriculo(gradoId: string, anioLectivoId?: string): Promise<any> {
    return this.model.findUnique({
      where: { id: gradoId },
      include: {
        curriculogrado: {
          where: anioLectivoId ? { aniolectivo_id: anioLectivoId } : undefined,
          include: {
            areacurricular: true,
            aniolectivo: true,
          },
          orderBy: {
            orden: 'asc',
          },
        },
      },
    });
  }

  /**
   * Contar grados por institución
   */
  async countByInstitucion(institucionId: string, activo?: boolean): Promise<number> {
    return this.model.count({
      where: {
        institucion_id: institucionId,
        ...(activo !== undefined && { activo }),
      },
    });
  }

  /**
   * Contar grados por nivel educativo
   */
  async countByNivel(nivelId: string, activo: boolean = true): Promise<number> {
    return this.model.count({
      where: {
        nivel_id: nivelId,
        activo,
      },
    });
  }
}

export default GradoRepository;
