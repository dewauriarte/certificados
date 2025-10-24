import { configuracioninstitucion } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Configuración de Institución
 *
 * Maneja la configuración general de la institución educativa
 * Solo puede existir una institución activa a la vez
 */
export class ConfiguracionInstitucionRepository extends BaseRepository<configuracioninstitucion> {
  constructor() {
    super('configuracioninstitucion');
  }

  /**
   * Obtener la institución activa
   * Solo debe existir una institución activa a la vez
   */
  async findActiva(): Promise<configuracioninstitucion | null> {
    return this.model.findFirst({
      where: {
        activo: true,
      },
    });
  }

  /**
   * Buscar institución por código modular
   */
  async findByCodigoModular(codigoModular: string): Promise<configuracioninstitucion | null> {
    return this.model.findUnique({
      where: {
        codigomodular: codigoModular,
      },
    });
  }

  /**
   * Verificar si existe una institución por código modular
   */
  async existsByCodigoModular(codigoModular: string): Promise<boolean> {
    const count = await this.model.count({
      where: {
        codigomodular: codigoModular,
      },
    });
    return count > 0;
  }

  /**
   * Obtener todas las instituciones
   */
  async findAll(includeInactivas: boolean = false): Promise<configuracioninstitucion[]> {
    return this.model.findMany({
      where: includeInactivas ? {} : { activo: true },
      orderBy: {
        nombre: 'asc',
      },
    });
  }

  /**
   * Establecer una institución como activa (desactiva las demás)
   */
  async setActiva(institucionId: string): Promise<configuracioninstitucion> {
    return this.transaction(async (tx) => {
      // Desactivar todas las instituciones
      await tx.configuracioninstitucion.updateMany({
        where: {},
        data: { activo: false },
      });

      // Activar la institución seleccionada
      return tx.configuracioninstitucion.update({
        where: { id: institucionId },
        data: {
          activo: true,
          fechaactualizacion: new Date(),
        },
      });
    });
  }

  /**
   * Actualizar información de la institución
   */
  async updateInstitucion(
    id: string,
    data: Partial<Omit<configuracioninstitucion, 'id'>>
  ): Promise<configuracioninstitucion> {
    return this.model.update({
      where: { id },
      data: {
        ...data,
        fechaactualizacion: new Date(),
      },
    });
  }

  /**
   * Contar instituciones
   */
  async count(activo?: boolean): Promise<number> {
    return this.model.count({
      where: activo !== undefined ? { activo } : {},
    });
  }

  /**
   * Verificar si existe una institución activa
   */
  async hasActivaInstitucion(): Promise<boolean> {
    const count = await this.model.count({
      where: { activo: true },
    });
    return count > 0;
  }
}

export default ConfiguracionInstitucionRepository;
