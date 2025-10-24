import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AnioLectivoService } from '../services/anioLectivo.service';

const service = new AnioLectivoService();

/**
 * GET /api/anios-lectivos
 * Obtener todos los años lectivos
 */
export const getAniosLectivos = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const { orden } = req.query;
    const ordenDesc = orden === 'desc';

    const aniosLectivos = await service.getAll(institucionId, ordenDesc);

    res.status(200).json({
      success: true,
      data: aniosLectivos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener años lectivos',
    });
  }
};

/**
 * GET /api/anios-lectivos/activo
 * Obtener el año lectivo activo
 */
export const getAnioLectivoActivo = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const anioActivo = await service.getActivo(institucionId);

    if (!anioActivo) {
      res.status(404).json({
        success: false,
        error: 'No hay un año lectivo activo',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: anioActivo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener año activo',
    });
  }
};

/**
 * GET /api/anios-lectivos/:id
 * Obtener año lectivo por ID
 */
export const getAnioLectivoById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const anioLectivo = await service.getById(id);

    if (!anioLectivo) {
      res.status(404).json({
        success: false,
        error: 'Año lectivo no encontrado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: anioLectivo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener año lectivo',
    });
  }
};

/**
 * POST /api/anios-lectivos
 * Crear nuevo año lectivo
 */
export const createAnioLectivo = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        errors: errors.array(),
      });
      return;
    }

    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const anioLectivo = await service.create(req.body, institucionId);

    res.status(201).json({
      success: true,
      message: 'Año lectivo creado exitosamente',
      data: anioLectivo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al crear año lectivo',
    });
  }
};

/**
 * PUT /api/anios-lectivos/:id
 * Actualizar año lectivo
 */
export const updateAnioLectivo = async (req: Request, res: Response): Promise<void> => {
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
    const anioLectivo = await service.update(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Año lectivo actualizado exitosamente',
      data: anioLectivo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al actualizar año lectivo',
    });
  }
};

/**
 * DELETE /api/anios-lectivos/:id
 * Eliminar año lectivo (soft delete)
 */
export const deleteAnioLectivo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const anioLectivo = await service.delete(id);

    res.status(200).json({
      success: true,
      message: 'Año lectivo eliminado exitosamente',
      data: anioLectivo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al eliminar año lectivo',
    });
  }
};

/**
 * PATCH /api/anios-lectivos/:id/activar
 * Activar un año lectivo (desactiva los demás)
 */
export const activarAnioLectivo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const anioLectivo = await service.activar(id, institucionId);

    res.status(200).json({
      success: true,
      message: 'Año lectivo activado exitosamente',
      data: anioLectivo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al activar año lectivo',
    });
  }
};

/**
 * PATCH /api/anios-lectivos/:id/desactivar
 * Desactivar un año lectivo
 */
export const desactivarAnioLectivo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const anioLectivo = await service.desactivar(id);

    res.status(200).json({
      success: true,
      message: 'Año lectivo desactivado exitosamente',
      data: anioLectivo,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al desactivar año lectivo',
    });
  }
};
