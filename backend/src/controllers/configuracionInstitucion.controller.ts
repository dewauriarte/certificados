import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { ConfiguracionInstitucionService } from '../services/configuracionInstitucion.service';

const service = new ConfiguracionInstitucionService();

/**
 * GET /api/configuracion-institucion
 * Obtener todas las instituciones
 */
export const getInstituciones = async (req: Request, res: Response): Promise<void> => {
  try {
    const { includeInactivas } = req.query;

    const instituciones = await service.getAll(includeInactivas === 'true');

    res.status(200).json({
      success: true,
      data: instituciones,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener instituciones',
    });
  }
};

/**
 * GET /api/configuracion-institucion/activa
 * Obtener la institución activa
 */
export const getInstitucionActiva = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucion = await service.getInstitucionActiva();

    if (!institucion) {
      res.status(404).json({
        success: false,
        error: 'No hay institución activa configurada',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: institucion,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener institución activa',
    });
  }
};

/**
 * GET /api/configuracion-institucion/:id
 * Obtener institución por ID
 */
export const getInstitucionById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const institucion = await service.getById(id);

    if (!institucion) {
      res.status(404).json({
        success: false,
        error: 'Institución no encontrada',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: institucion,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener institución',
    });
  }
};

/**
 * POST /api/configuracion-institucion
 * Crear nueva institución
 */
export const createInstitucion = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        errors: errors.array(),
      });
      return;
    }

    const institucion = await service.create(req.body);

    res.status(201).json({
      success: true,
      data: institucion,
      message: 'Institución creada exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al crear institución',
    });
  }
};

/**
 * PUT /api/configuracion-institucion/:id
 * Actualizar institución
 */
export const updateInstitucion = async (req: Request, res: Response): Promise<void> => {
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
    const institucion = await service.update(id, req.body);

    res.status(200).json({
      success: true,
      data: institucion,
      message: 'Institución actualizada exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al actualizar institución',
    });
  }
};

/**
 * PATCH /api/configuracion-institucion/:id/activar
 * Establecer institución como activa
 */
export const activarInstitucion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const institucion = await service.setActiva(id);

    res.status(200).json({
      success: true,
      data: institucion,
      message: 'Institución activada exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al activar institución',
    });
  }
};

/**
 * DELETE /api/configuracion-institucion/:id
 * Eliminar institución
 */
export const deleteInstitucion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const institucion = await service.delete(id);

    res.status(200).json({
      success: true,
      data: institucion,
      message: 'Institución eliminada exitosamente',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al eliminar institución',
    });
  }
};

/**
 * GET /api/configuracion-institucion/estadisticas
 * Obtener estadísticas de instituciones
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
