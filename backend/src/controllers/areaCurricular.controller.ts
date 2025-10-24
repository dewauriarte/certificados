import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AreaCurricularService } from '../services/areaCurricular.service';

const service = new AreaCurricularService();

/**
 * GET /api/areas-curriculares
 * Obtener todas las áreas curriculares
 */
export const getAreasCurriculares = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const { ordenar } = req.query;
    const ordenarPorOrden = ordenar !== 'false';

    const areas = await service.getAll(institucionId, ordenarPorOrden);

    res.status(200).json({
      success: true,
      data: areas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener áreas curriculares',
    });
  }
};

/**
 * GET /api/areas-curriculares/activas
 * Obtener áreas curriculares activas
 */
export const getAreasCurricularesActivas = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const areas = await service.getActivas(institucionId);

    res.status(200).json({
      success: true,
      data: areas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener áreas activas',
    });
  }
};

/**
 * GET /api/areas-curriculares/transversales
 * Obtener competencias transversales
 */
export const getCompetenciasTransversales = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const { activo } = req.query;
    const activoFilter = activo !== 'false';

    const areas = await service.getTransversales(institucionId, activoFilter);

    res.status(200).json({
      success: true,
      data: areas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener competencias transversales',
    });
  }
};

/**
 * GET /api/areas-curriculares/no-transversales
 * Obtener áreas NO transversales
 */
export const getAreasNoTransversales = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const { activo } = req.query;
    const activoFilter = activo !== 'false';

    const areas = await service.getNoTransversales(institucionId, activoFilter);

    res.status(200).json({
      success: true,
      data: areas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener áreas no transversales',
    });
  }
};

/**
 * GET /api/areas-curriculares/:id
 * Obtener área curricular por ID
 */
export const getAreaCurricularById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const area = await service.getById(id);

    if (!area) {
      res.status(404).json({
        success: false,
        error: 'Área curricular no encontrada',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: area,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener área curricular',
    });
  }
};

/**
 * GET /api/areas-curriculares/:id/curriculo
 * Obtener área curricular con currículo asignado
 */
export const getAreaCurricularWithCurriculo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { anioLectivoId } = req.query;

    const area = await service.getWithCurriculo(id, anioLectivoId as string);

    if (!area) {
      res.status(404).json({
        success: false,
        error: 'Área curricular no encontrada',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: area,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener currículo del área',
    });
  }
};

/**
 * POST /api/areas-curriculares
 * Crear nueva área curricular
 */
export const createAreaCurricular = async (req: Request, res: Response): Promise<void> => {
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

    const area = await service.create(req.body, institucionId);

    res.status(201).json({
      success: true,
      message: 'Área curricular creada exitosamente',
      data: area,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al crear área curricular',
    });
  }
};

/**
 * PUT /api/areas-curriculares/:id
 * Actualizar área curricular
 */
export const updateAreaCurricular = async (req: Request, res: Response): Promise<void> => {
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
    const area = await service.update(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Área curricular actualizada exitosamente',
      data: area,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al actualizar área curricular',
    });
  }
};

/**
 * DELETE /api/areas-curriculares/:id
 * Eliminar área curricular (soft delete)
 */
export const deleteAreaCurricular = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const area = await service.delete(id);

    res.status(200).json({
      success: true,
      message: 'Área curricular eliminada exitosamente',
      data: area,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al eliminar área curricular',
    });
  }
};

/**
 * PATCH /api/areas-curriculares/:id/transversal
 * Marcar/Desmarcar como competencia transversal
 */
export const marcarTransversal = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { esTransversal } = req.body;

    if (typeof esTransversal !== 'boolean') {
      res.status(400).json({
        success: false,
        error: 'El campo esTransversal debe ser booleano',
      });
      return;
    }

    const area = await service.marcarTransversal(id, esTransversal);

    res.status(200).json({
      success: true,
      message: `Área ${esTransversal ? 'marcada' : 'desmarcada'} como competencia transversal`,
      data: area,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al marcar como transversal',
    });
  }
};

/**
 * PATCH /api/areas-curriculares/:id/toggle-activo
 * Activar/Desactivar área curricular
 */
export const toggleActivoAreaCurricular = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const area = await service.toggleActivo(id);

    res.status(200).json({
      success: true,
      message: `Área curricular ${area.activo ? 'activada' : 'desactivada'} exitosamente`,
      data: area,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al cambiar estado del área curricular',
    });
  }
};
