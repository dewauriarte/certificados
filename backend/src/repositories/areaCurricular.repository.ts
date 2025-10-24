import { areacurricular } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Áreas Curriculares
 * 
 * Maneja las operaciones CRUD y consultas específicas para áreas curriculares
 * Ejemplos: Matemática, Comunicación, Educación Física, etc.
 */
export class AreaCurricularRepository extends BaseRepository<areacurricular> {
  constructor() {
    super('areacurricular');
  }

  /**
   * Buscar área curricular por código
   */
  async findByCodigo(codigo: string, institucionId: string): Promise<areacurricular | null> {
    return this.model.findFirst({
      where: {
        codigo,
        institucion_id: institucionId,
      },
    });
  }

  /**
   * Obtener áreas curriculares por institución
   */
  async findByInstitucion(
    institucionId: string,
    options?: {
      activo?: boolean;
      ordenarPorOrden?: boolean;
    }
  ): Promise<areacurricular[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        ...(options?.activo !== undefined && { activo: options.activo }),
      },
      orderBy: options?.ordenarPorOrden !== false ? { orden: 'asc' } : undefined,
    });
  }

  /**
   * Obtener áreas curriculares activas
   */
  async findActivas(institucionId: string): Promise<areacurricular[]> {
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
   * Obtener competencias transversales
   */
  async findTransversales(institucionId: string, activo: boolean = true): Promise<areacurricular[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        escompetenciatransversal: true,
        activo,
      },
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Obtener áreas NO transversales
   */
  async findNoTransversales(institucionId: string, activo: boolean = true): Promise<areacurricular[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        escompetenciatransversal: false,
        activo,
      },
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Verificar si existe un área por código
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
   * Obtener área con currículo asignado
   */
  async findWithCurriculo(areaId: string, anioLectivoId?: string): Promise<any> {
    return this.model.findUnique({
      where: { id: areaId },
      include: {
        curriculogrado: {
          where: anioLectivoId ? { aniolectivo_id: anioLectivoId } : undefined,
          include: {
            grado: true,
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
   * Contar áreas curriculares por institución
   */
  async countByInstitucion(
    institucionId: string,
    options?: {
      activo?: boolean;
      transversal?: boolean;
    }
  ): Promise<number> {
    return this.model.count({
      where: {
        institucion_id: institucionId,
        ...(options?.activo !== undefined && { activo: options.activo }),
        ...(options?.transversal !== undefined && { 
          escompetenciatransversal: options.transversal 
        }),
      },
    });
  }
}

export default AreaCurricularRepository;
