import { aniolectivo } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Años Lectivos
 * 
 * Maneja las operaciones CRUD y consultas específicas para años lectivos
 * Solo un año puede estar activo a la vez por institución
 */
export class AnioLectivoRepository extends BaseRepository<aniolectivo> {
  constructor() {
    super('aniolectivo');
  }

  /**
   * Buscar año lectivo por año
   */
  async findByAnio(anio: number, institucionId: string): Promise<aniolectivo | null> {
    return this.model.findFirst({
      where: {
        anio,
        institucion_id: institucionId,
      },
    });
  }

  /**
   * Obtener el año lectivo activo
   */
  async findActivo(institucionId: string): Promise<aniolectivo | null> {
    return this.model.findFirst({
      where: {
        institucion_id: institucionId,
        activo: true,
      },
    });
  }

  /**
   * Establecer un año como activo (desactiva los demás)
   */
  async setActivo(anioLectivoId: string, institucionId: string): Promise<aniolectivo> {
    return this.transaction(async (tx) => {
      // Desactivar todos los años de la institución
      await tx.aniolectivo.updateMany({
        where: { institucion_id: institucionId },
        data: { activo: false },
      });

      // Activar el año seleccionado
      return tx.aniolectivo.update({
        where: { id: anioLectivoId },
        data: { activo: true },
      });
    });
  }

  /**
   * Obtener años lectivos por institución
   */
  async findByInstitucion(
    institucionId: string,
    options?: {
      activo?: boolean;
      ordenDesc?: boolean;
    }
  ): Promise<aniolectivo[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        ...(options?.activo !== undefined && { activo: options.activo }),
      },
      orderBy: {
        anio: options?.ordenDesc ? 'desc' : 'asc',
      },
    });
  }

  /**
   * Verificar si existe un año lectivo
   */
  async existsByAnio(anio: number, institucionId: string): Promise<boolean> {
    const count = await this.model.count({
      where: {
        anio,
        institucion_id: institucionId,
      },
    });
    return count > 0;
  }

  /**
   * Obtener años lectivos con rango de fechas
   */
  async findInRange(
    institucionId: string,
    fechaInicio: Date,
    fechaFin: Date
  ): Promise<aniolectivo[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        OR: [
          {
            fechainicio: {
              gte: fechaInicio,
              lte: fechaFin,
            },
          },
          {
            fechafin: {
              gte: fechaInicio,
              lte: fechaFin,
            },
          },
        ],
      },
      orderBy: {
        anio: 'desc',
      },
    });
  }

  /**
   * Contar años lectivos por institución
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

export default AnioLectivoRepository;
