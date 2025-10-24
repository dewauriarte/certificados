import { estudiante } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Estudiantes
 * 
 * Maneja las operaciones CRUD y consultas específicas para estudiantes
 */
export class EstudianteRepository extends BaseRepository<estudiante> {
  constructor() {
    super('estudiante');
  }

  /**
   * Buscar estudiante por DNI
   */
  async findByDNI(dni: string, institucionId: string): Promise<estudiante | null> {
    return this.model.findFirst({
      where: {
        dni,
        institucion_id: institucionId,
      },
    });
  }

  /**
   * Buscar estudiante por DNI (sin restricción de institución)
   */
  async findByDNIGlobal(dni: string): Promise<estudiante | null> {
    return this.model.findFirst({
      where: { dni },
    });
  }

  /**
   * Buscar estudiantes por nombre
   */
  async searchByName(
    searchTerm: string,
    institucionId: string,
    limit: number = 10
  ): Promise<estudiante[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        OR: [
          { nombres: { contains: searchTerm, mode: 'insensitive' } },
          { apellidopaterno: { contains: searchTerm, mode: 'insensitive' } },
          { apellidomaterno: { contains: searchTerm, mode: 'insensitive' } },
          { nombrecompleto: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      take: limit,
      orderBy: [
        { apellidopaterno: 'asc' },
        { apellidomaterno: 'asc' },
        { nombres: 'asc' },
      ],
    });
  }

  /**
   * Obtener estudiantes por institución
   */
  async findByInstitucion(
    institucionId: string,
    options?: {
      skip?: number;
      take?: number;
      estado?: string;
    }
  ): Promise<estudiante[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        ...(options?.estado && { estado: options.estado }),
      },
      skip: options?.skip,
      take: options?.take,
      orderBy: [
        { apellidopaterno: 'asc' },
        { apellidomaterno: 'asc' },
        { nombres: 'asc' },
      ],
    });
  }

  /**
   * Obtener estudiantes activos
   */
  async findActivos(institucionId: string): Promise<estudiante[]> {
    return this.model.findMany({
      where: {
        institucion_id: institucionId,
        estado: 'ACTIVO',
      },
      orderBy: [
        { apellidopaterno: 'asc' },
        { apellidomaterno: 'asc' },
        { nombres: 'asc' },
      ],
    });
  }

  /**
   * Obtener estudiantes con sus matrículas
   */
  async findWithMatriculas(estudianteId: string): Promise<any> {
    return this.model.findUnique({
      where: { id: estudianteId },
      include: {
        matricula: {
          include: {
            grado: true,
            aniolectivo: true,
            seccion: true,
          },
          orderBy: {
            fecharegistro: 'desc',
          },
        },
      },
    });
  }

  /**
   * Obtener estudiantes con certificados
   */
  async findWithCertificados(estudianteId: string): Promise<any> {
    return this.model.findUnique({
      where: { id: estudianteId },
      include: {
        certificado: {
          include: {
            certificadodetalle: {
              include: {
                aniolectivo: true,
                grado: true,
              },
            },
          },
          orderBy: {
            fechaemision: 'desc',
          },
        },
      },
    });
  }

  /**
   * Contar estudiantes por institución
   */
  async countByInstitucion(institucionId: string, estado?: string): Promise<number> {
    return this.model.count({
      where: {
        institucion_id: institucionId,
        ...(estado && { estado }),
      },
    });
  }

  /**
   * Verificar si existe estudiante con DNI
   */
  async existsByDNI(dni: string, institucionId: string): Promise<boolean> {
    const count = await this.model.count({
      where: {
        dni,
        institucion_id: institucionId,
      },
    });
    return count > 0;
  }

  /**
   * Actualizar estado del estudiante
   */
  async updateEstado(estudianteId: string, nuevoEstado: string): Promise<estudiante> {
    return this.model.update({
      where: { id: estudianteId },
      data: {
        estado: nuevoEstado,
        fechaactualizacion: new Date(),
      },
    });
  }

  /**
   * Búsqueda con filtros y paginación
   */
  async search(params: {
    institucionId: string;
    nombre?: string;
    dni?: string;
    estado?: string;
    page?: number;
    limit?: number;
  }): Promise<{ data: estudiante[]; total: number; page: number; limit: number }> {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {
      institucion_id: params.institucionId,
    };

    // Filtro por nombre
    if (params.nombre) {
      where.OR = [
        { nombres: { contains: params.nombre, mode: 'insensitive' } },
        { apellidopaterno: { contains: params.nombre, mode: 'insensitive' } },
        { apellidomaterno: { contains: params.nombre, mode: 'insensitive' } },
        { nombrecompleto: { contains: params.nombre, mode: 'insensitive' } },
      ];
    }

    // Filtro por DNI
    if (params.dni) {
      where.dni = { contains: params.dni };
    }

    // Filtro por estado
    if (params.estado) {
      where.estado = params.estado;
    }

    const [data, total] = await Promise.all([
      this.model.findMany({
        where,
        skip,
        take: limit,
        orderBy: [
          { apellidopaterno: 'asc' },
          { apellidomaterno: 'asc' },
          { nombres: 'asc' },
        ],
      }),
      this.model.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
    };
  }
}

export default EstudianteRepository;
