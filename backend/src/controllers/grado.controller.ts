import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { GradoService } from '../services/grado.service';

const service = new GradoService();

/**
 * GET /api/grados
 * Obtener todos los grados
 */
export const getGrados = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const { includeNivel } = req.query;
    const incluir = includeNivel === 'true';

    const grados = await service.getAll(institucionId, incluir);

    res.status(200).json({
      success: true,
      data: grados,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener grados',
    });
  }
};

/**
 * GET /api/grados/activos
 * Obtener grados activos
 */
export const getGradosActivos = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const grados = await service.getActivos(institucionId);

    res.status(200).json({
      success: true,
      data: grados,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener grados activos',
    });
  }
};

/**
 * GET /api/grados/nivel/:nivelId
 * Obtener grados por nivel educativo
 */
export const getGradosByNivel = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nivelId } = req.params;
    const { includeInactivos } = req.query;
    const incluir = includeInactivos === 'true';

    const grados = await service.getByNivel(nivelId, incluir);

    res.status(200).json({
      success: true,
      data: grados,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener grados por nivel',
    });
  }
};

/**
 * GET /api/grados/:id
 * Obtener grado por ID
 */
export const getGradoById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const grado = await service.getById(id);

    if (!grado) {
      res.status(404).json({
        success: false,
        error: 'Grado no encontrado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: grado,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener grado',
    });
  }
};

/**
 * GET /api/grados/:id/curriculo
 * Obtener grado con currículo asignado
 */
export const getGradoWithCurriculo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { anioLectivoId } = req.query;

    const grado = await service.getWithCurriculo(id, anioLectivoId as string);

    if (!grado) {
      res.status(404).json({
        success: false,
        error: 'Grado no encontrado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: grado,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener currículo del grado',
    });
  }
};

/**
 * POST /api/grados
 * Crear nuevo grado
 */
export const createGrado = async (req: Request, res: Response): Promise<void> => {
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

    const grado = await service.create(req.body, institucionId);

    res.status(201).json({
      success: true,
      message: 'Grado creado exitosamente',
      data: grado,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al crear grado',
    });
  }
};

/**
 * PUT /api/grados/:id
 * Actualizar grado
 */
export const updateGrado = async (req: Request, res: Response): Promise<void> => {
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
    const grado = await service.update(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Grado actualizado exitosamente',
      data: grado,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al actualizar grado',
    });
  }
};

/**
 * DELETE /api/grados/:id
 * Eliminar grado (soft delete)
 */
export const deleteGrado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const grado = await service.delete(id);

    res.status(200).json({
      success: true,
      message: 'Grado eliminado exitosamente',
      data: grado,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al eliminar grado',
    });
  }
};

/**
 * PATCH /api/grados/:id/toggle-activo
 * Activar/Desactivar grado
 */
export const toggleActivoGrado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const grado = await service.toggleActivo(id);

    res.status(200).json({
      success: true,
      message: `Grado ${grado.activo ? 'activado' : 'desactivado'} exitosamente`,
      data: grado,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al cambiar estado del grado',
    });
  }
};
