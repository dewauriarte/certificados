import { certificado, Prisma } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Filtros para búsqueda de certificados
 */
export interface CertificadoFilters {
  codigovirtual?: string;
  numero?: string;
  dni?: string;
  estudiante?: string;
  estado?: string;
  fechadesde?: string;
  fechahasta?: string;
  anio?: number;
  page?: number;
  limit?: number;
}

/**
 * Repositorio de Certificados
 *
 * Maneja los certificados de estudios emitidos por la institución
 */
export class CertificadoRepository extends BaseRepository<certificado> {
  constructor() {
    super('certificado');
  }

  /**
   * Buscar certificado por código virtual
   */
  async findByCodigoVirtual(codigoVirtual: string): Promise<certificado | null> {
    return this.model.findUnique({
      where: {
        codigovirtual: codigoVirtual,
      },
      include: {
        estudiante: {
          select: {
            id: true,
            dni: true,
            nombres: true,
            apellidopaterno: true,
            apellidomaterno: true,
            nombrecompleto: true,
          },
        },
        usuario_certificado_usuarioemision_idTousuario: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
      },
    });
  }

  /**
   * Buscar certificado por número
   */
  async findByNumero(numero: string): Promise<certificado | null> {
    return this.model.findUnique({
      where: {
        numero: numero,
      },
      include: {
        estudiante: {
          select: {
            id: true,
            dni: true,
            nombres: true,
            apellidopaterno: true,
            apellidomaterno: true,
            nombrecompleto: true,
          },
        },
      },
    });
  }

  /**
   * Verificar si existe un certificado por código virtual
   */
  async existsByCodigoVirtual(codigoVirtual: string): Promise<boolean> {
    const count = await this.model.count({
      where: {
        codigovirtual: codigoVirtual,
      },
    });
    return count > 0;
  }

  /**
   * Obtener certificados con filtros y paginación
   */
  async findWithFilters(filters: CertificadoFilters): Promise<{
    data: certificado[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const page = filters.page || 1;
    const limit = filters.limit || 12;
    const skip = (page - 1) * limit;

    // Construir condiciones WHERE
    const where: Prisma.certificadoWhereInput = {};

    if (filters.codigovirtual) {
      where.codigovirtual = {
        contains: filters.codigovirtual,
        mode: 'insensitive',
      };
    }

    if (filters.numero) {
      where.numero = {
        contains: filters.numero,
        mode: 'insensitive',
      };
    }

    if (filters.estado) {
      where.estado = filters.estado;
    }

    if (filters.fechadesde || filters.fechahasta) {
      where.fechaemision = {};
      if (filters.fechadesde) {
        where.fechaemision.gte = new Date(filters.fechadesde);
      }
      if (filters.fechahasta) {
        where.fechaemision.lte = new Date(filters.fechahasta);
      }
    }

    // Filtros relacionados con estudiante
    if (filters.dni || filters.estudiante) {
      where.estudiante = {};
      if (filters.dni) {
        where.estudiante.dni = filters.dni;
      }
      if (filters.estudiante) {
        where.estudiante.OR = [
          { nombres: { contains: filters.estudiante, mode: 'insensitive' } },
          { apellidopaterno: { contains: filters.estudiante, mode: 'insensitive' } },
          { apellidomaterno: { contains: filters.estudiante, mode: 'insensitive' } },
          { nombrecompleto: { contains: filters.estudiante, mode: 'insensitive' } },
        ];
      }
    }

    // Ejecutar consultas en paralelo
    const [data, total] = await Promise.all([
      this.model.findMany({
        where,
        include: {
          estudiante: {
            select: {
              id: true,
              dni: true,
              nombres: true,
              apellidopaterno: true,
              apellidomaterno: true,
              nombrecompleto: true,
            },
          },
          usuario_certificado_usuarioemision_idTousuario: {
            select: {
              id: true,
              nombre: true,
              email: true,
            },
          },
        },
        skip,
        take: limit,
        orderBy: {
          fechacreacion: 'desc',
        },
      }),
      this.model.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * Obtener certificado con sus detalles completos
   */
  async findWithDetails(id: string) {
    return this.model.findUnique({
      where: { id },
      include: {
        estudiante: true,
        usuario_certificado_usuarioemision_idTousuario: {
          select: {
            id: true,
            nombre: true,
            email: true,
          },
        },
        certificadodetalle: {
          include: {
            aniolectivo: true,
            grado: true,
            certificadonota: {
              include: {
                areacurricular: true,
              },
              orderBy: {
                orden: 'asc',
              },
            },
          },
          orderBy: {
            orden: 'asc',
          },
        },
      },
    });
  }

  /**
   * Obtener certificados de un estudiante
   */
  async findByEstudiante(estudianteId: string): Promise<certificado[]> {
    return this.model.findMany({
      where: {
        estudiante_id: estudianteId,
      },
      orderBy: {
        fechaemision: 'desc',
      },
    });
  }

  /**
   * Anular un certificado
   */
  async anular(
    id: string,
    usuarioId: string,
    motivo: string
  ): Promise<certificado> {
    return this.model.update({
      where: { id },
      data: {
        estado: 'ANULADO',
        usuarioanulacion_id: usuarioId,
        fechaanulacion: new Date(),
        motivoanulacion: motivo,
      },
    });
  }

  /**
   * Actualizar URL del PDF generado
   */
  async updatePdfUrl(
    id: string,
    urlPdf: string,
    hashPdf: string,
    urlQR?: string
  ): Promise<certificado> {
    return this.model.update({
      where: { id },
      data: {
        urlpdf: urlPdf,
        hashpdf: hashPdf,
        ...(urlQR && { urlqr: urlQR }),
      },
    });
  }

  /**
   * Contar certificados por estado
   */
  async countByEstado(): Promise<Record<string, number>> {
    const results = await this.model.groupBy({
      by: ['estado'],
      _count: true,
    });

    return results.reduce((acc: Record<string, number>, curr: any) => {
      acc[curr.estado] = curr._count;
      return acc;
    }, {} as Record<string, number>);
  }

  /**
   * Obtener estadísticas de certificados
   */
  async getEstadisticas() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    const [total, emitidos, anulados, rectificados, esteMes, esteAnio] = await Promise.all([
      this.model.count(),
      this.model.count({ where: { estado: 'EMITIDO' } }),
      this.model.count({ where: { estado: 'ANULADO' } }),
      this.model.count({ where: { estado: 'RECTIFICADO' } }),
      this.model.count({ where: { fechacreacion: { gte: startOfMonth } } }),
      this.model.count({ where: { fechacreacion: { gte: startOfYear } } }),
    ]);

    return {
      total,
      emitidos,
      anulados,
      rectificados,
      esteMes,
      esteAnio,
    };
  }
}

