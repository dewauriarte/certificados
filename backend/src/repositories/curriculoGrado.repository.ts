import { curriculogrado } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Currículo por Grado
 * 
 * Maneja la asignación de áreas curriculares a grados por año lectivo
 * Permite gestionar qué áreas se dictan en cada grado y año
 */
export class CurriculoGradoRepository extends BaseRepository<curriculogrado> {
  constructor() {
    super('curriculogrado');
  }

  /**
   * Buscar currículo por grado y año lectivo
   */
  async findByGradoAndAnio(
    gradoId: string,
    anioLectivoId: string,
    includeRelations: boolean = false
  ): Promise<any[]> {
    return this.model.findMany({
      where: {
        grado_id: gradoId,
        aniolectivo_id: anioLectivoId,
        activo: true,
      },
      include: includeRelations
        ? {
            areacurricular: true,
            grado: {
              include: {
                niveleducativo: true,
              },
            },
            aniolectivo: true,
          }
        : undefined,
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Buscar currículo por grado (todos los años)
   */
  async findByGrado(gradoId: string, activo: boolean = true): Promise<curriculogrado[]> {
    return this.model.findMany({
      where: {
        grado_id: gradoId,
        activo,
      },
      include: {
        areacurricular: true,
        aniolectivo: true,
      },
      orderBy: [
        { aniolectivo: { anio: 'desc' } },
        { orden: 'asc' },
      ],
    });
  }

  /**
   * Buscar currículo por área curricular
   */
  async findByArea(areaId: string, anioLectivoId?: string): Promise<any[]> {
    return this.model.findMany({
      where: {
        area_id: areaId,
        ...(anioLectivoId && { aniolectivo_id: anioLectivoId }),
        activo: true,
      },
      include: {
        grado: {
          include: {
            niveleducativo: true,
          },
        },
        aniolectivo: true,
      },
      orderBy: {
        orden: 'asc',
      },
    });
  }

  /**
   * Buscar currículo por año lectivo
   */
  async findByAnioLectivo(anioLectivoId: string, includeRelations: boolean = true): Promise<any[]> {
    return this.model.findMany({
      where: {
        aniolectivo_id: anioLectivoId,
        activo: true,
      },
      include: includeRelations
        ? {
            areacurricular: true,
            grado: {
              include: {
                niveleducativo: true,
              },
            },
          }
        : undefined,
      orderBy: [
        { grado: { orden: 'asc' } },
        { orden: 'asc' },
      ],
    });
  }

  /**
   * Verificar si existe una asignación
   */
  async existsAsignacion(
    areaId: string,
    gradoId: string,
    anioLectivoId: string
  ): Promise<boolean> {
    const count = await this.model.count({
      where: {
        area_id: areaId,
        grado_id: gradoId,
        aniolectivo_id: anioLectivoId,
      },
    });
    return count > 0;
  }

  /**
   * Asignar múltiples áreas a un grado
   */
  async asignarAreas(
    gradoId: string,
    anioLectivoId: string,
    areas: Array<{ areaId: string; orden: number }>
  ): Promise<curriculogrado[]> {
    return this.transaction(async (tx) => {
      const asignaciones = await Promise.all(
        areas.map((area) =>
          tx.curriculogrado.create({
            data: {
              area_id: area.areaId,
              grado_id: gradoId,
              aniolectivo_id: anioLectivoId,
              orden: area.orden,
              activo: true,
            },
          })
        )
      );
      return asignaciones;
    });
  }

  /**
   * Eliminar asignaciones de áreas de un grado y año
   */
  async eliminarAsignaciones(gradoId: string, anioLectivoId: string): Promise<number> {
    const result = await this.model.deleteMany({
      where: {
        grado_id: gradoId,
        aniolectivo_id: anioLectivoId,
      },
    });
    return result.count;
  }

  /**
   * Actualizar orden de áreas
   */
  async actualizarOrdenes(
    gradoId: string,
    anioLectivoId: string,
    ordenes: Array<{ curriculoId: string; orden: number }>
  ): Promise<void> {
    await this.transaction(async (tx) => {
      await Promise.all(
        ordenes.map((item) =>
          tx.curriculogrado.update({
            where: { id: item.curriculoId },
            data: { orden: item.orden },
          })
        )
      );
    });
  }

  /**
   * Contar asignaciones por grado
   */
  async countByGrado(gradoId: string, anioLectivoId?: string): Promise<number> {
    return this.model.count({
      where: {
        grado_id: gradoId,
        ...(anioLectivoId && { aniolectivo_id: anioLectivoId }),
        activo: true,
      },
    });
  }

  /**
   * Obtener resumen de currículo por año lectivo
   */
  async getResumenByAnio(anioLectivoId: string): Promise<any[]> {
    return this.model.groupBy({
      by: ['grado_id'],
      where: {
        aniolectivo_id: anioLectivoId,
        activo: true,
      },
      _count: {
        area_id: true,
      },
    });
  }
}

export default CurriculoGradoRepository;
