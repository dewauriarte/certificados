import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { CertificadoService } from '../services/certificado.service';

const service = new CertificadoService();

/**
 * GET /api/certificados
 * Obtener todos los certificados con filtros y paginación
 */
export const getCertificados = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      codigovirtual,
      numero,
      dni,
      estudiante,
      estado,
      fechadesde,
      fechahasta,
      anio,
      page = '1',
      limit = '12',
    } = req.query;

    const filters = {
      codigovirtual: codigovirtual as string,
      numero: numero as string,
      dni: dni as string,
      estudiante: estudiante as string,
      estado: estado as string,
      fechadesde: fechadesde as string,
      fechahasta: fechahasta as string,
      anio: anio ? parseInt(anio as string) : undefined,
      page: parseInt(page as string),
      limit: parseInt(limit as string),
    };

    const result = await service.getAll(filters);

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener certificados',
    });
  }
};

/**
 * GET /api/certificados/search
 * Buscar certificados por texto
 */
export const searchCertificados = async (req: Request, res: Response): Promise<void> => {
  try {
    const { q, estado, fechadesde, fechahasta, page = '1', limit = '12' } = req.query;

    if (!q || typeof q !== 'string') {
      res.status(400).json({
        success: false,
        error: 'El parámetro de búsqueda "q" es requerido',
      });
      return;
    }

    const filters = {
      estado: estado as string,
      fechadesde: fechadesde as string,
      fechahasta: fechahasta as string,
      page: parseInt(page as string),
      limit: parseInt(limit as string),
    };

    const result = await service.search(q, filters);

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al buscar certificados',
    });
  }
};

/**
 * GET /api/certificados/:id
 * Obtener certificado por ID
 */
export const getCertificadoById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const certificado = await service.getById(id);

    res.status(200).json({
      success: true,
      data: certificado,
    });
  } catch (error) {
    const status = error instanceof Error && error.message.includes('no encontrado') ? 404 : 500;
    res.status(status).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener certificado',
    });
  }
};

/**
 * GET /api/certificados/codigo/:codigoVirtual
 * Obtener certificado por código virtual
 */
export const getCertificadoByCodigoVirtual = async (req: Request, res: Response): Promise<void> => {
  try {
    const { codigoVirtual } = req.params;

    const certificado = await service.getByCodigoVirtual(codigoVirtual);

    if (!certificado) {
      res.status(404).json({
        success: false,
        error: 'Certificado no encontrado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: certificado,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener certificado',
    });
  }
};

/**
 * GET /api/certificados/:id/detalles
 * Obtener certificado con todos sus detalles
 */
export const getCertificadoWithDetails = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const certificado = await service.getWithDetails(id);

    res.status(200).json({
      success: true,
      data: certificado,
    });
  } catch (error) {
    const status = error instanceof Error && error.message.includes('no encontrado') ? 404 : 500;
    res.status(status).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener certificado',
    });
  }
};

/**
 * POST /api/certificados
 * Crear nuevo certificado
 */
export const createCertificado = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        errors: errors.array(),
      });
      return;
    }

    // Obtener usuario de la sesión si está disponible
    const usuarioId = (req as any).usuario?.id;

    const certificado = await service.create({
      ...req.body,
      fechaemision: new Date(req.body.fechaemision),
      usuarioemision_id: usuarioId,
    });

    res.status(201).json({
      success: true,
      data: certificado,
      message: 'Certificado creado exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al crear certificado',
    });
  }
};

/**
 * PUT /api/certificados/:id
 * Actualizar certificado
 */
export const updateCertificado = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        errors: errors.array(),
      });
      return;
    }

    const { id } = req.params;

    const updateData = { ...req.body };
    if (updateData.fechaemision) {
      updateData.fechaemision = new Date(updateData.fechaemision);
    }

    const certificado = await service.update(id, updateData);

    res.status(200).json({
      success: true,
      data: certificado,
      message: 'Certificado actualizado exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al actualizar certificado',
    });
  }
};

/**
 * PATCH /api/certificados/:id/anular
 * Anular un certificado
 */
export const anularCertificado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { motivo } = req.body;

    if (!motivo) {
      res.status(400).json({
        success: false,
        error: 'El motivo de anulación es requerido',
      });
      return;
    }

    const usuarioId = (req as any).usuario?.id || 'SYSTEM';

    const certificado = await service.anular(id, usuarioId, motivo);

    res.status(200).json({
      success: true,
      data: certificado,
      message: 'Certificado anulado exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al anular certificado',
    });
  }
};

/**
 * POST /api/certificados/:id/generar-pdf
 * Generar PDF del certificado
 */
export const generarPdfCertificado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const { url, hash } = await service.generarPdf(id);

    res.status(200).json({
      success: true,
      url,
      hash,
      message: 'PDF generado exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al generar PDF',
    });
  }
};

/**
 * GET /api/certificados/:id/pdf
 * Descargar PDF del certificado
 */
export const descargarPdfCertificado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const certificado = await service.getById(id);

    if (!certificado.urlpdf) {
      res.status(404).json({
        success: false,
        error: 'El certificado no tiene PDF generado',
      });
      return;
    }

    // TODO: Implementar descarga real del archivo
    // Por ahora retornamos un mensaje
    res.status(200).json({
      success: true,
      message: 'Descarga de PDF - Funcionalidad en desarrollo',
      url: certificado.urlpdf,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al descargar PDF',
    });
  }
};

/**
 * GET /api/certificados/estadisticas
 * Obtener estadísticas de certificados
 */
export const getEstadisticas = async (req: Request, res: Response): Promise<void> => {
  try {
    const estadisticas = await service.getEstadisticas();

    res.status(200).json({
      success: true,
      data: estadisticas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener estadísticas',
    });
  }
};

/**
 * DELETE /api/certificados/:id
 * Eliminar certificado (solo administradores)
 */
export const deleteCertificado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await service.delete(id);

    res.status(200).json({
      success: true,
      message: 'Certificado eliminado exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al eliminar certificado',
    });
  }
};

