import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { EstudiantesService } from '../services/estudiantes.service';

const service = new EstudiantesService();

/**
 * GET /api/estudiantes
 * Obtener lista de estudiantes con filtros y paginación
 */
export const getEstudiantes = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const { nombre, dni, estado, page, limit } = req.query;

    const result = await service.search({
      institucionId,
      nombre: nombre as string,
      dni: dni as string,
      estado: estado as string,
      page: page ? parseInt(page as string) : 1,
      limit: limit ? parseInt(limit as string) : 10,
    });

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: Math.ceil(result.total / result.limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener estudiantes',
    });
  }
};

/**
 * GET /api/estudiantes/search
 * Búsqueda específica de estudiantes
 */
export const searchEstudiantes = async (req: Request, res: Response): Promise<void> => {
  try {
    const institucionId = req.user?.institucionId;

    if (!institucionId) {
      res.status(400).json({
        success: false,
        error: 'No se pudo determinar la institución del usuario',
      });
      return;
    }

    const { q, page, limit } = req.query;

    const result = await service.search({
      institucionId,
      nombre: q as string,
      page: page ? parseInt(page as string) : 1,
      limit: limit ? parseInt(limit as string) : 10,
    });

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error en la búsqueda',
    });
  }
};

/**
 * GET /api/estudiantes/:id
 * Obtener estudiante por ID
 */
export const getEstudianteById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const estudiante = await service.getById(id);

    if (!estudiante) {
      res.status(404).json({
        success: false,
        error: 'Estudiante no encontrado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: estudiante,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener estudiante',
    });
  }
};

/**
 * POST /api/estudiantes
 * Crear nuevo estudiante
 */
export const createEstudiante = async (req: Request, res: Response): Promise<void> => {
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

    const estudiante = await service.create(req.body, institucionId);

    res.status(201).json({
      success: true,
      message: 'Estudiante creado exitosamente',
      data: estudiante,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al crear estudiante',
    });
  }
};

/**
 * PUT /api/estudiantes/:id
 * Actualizar estudiante
 */
export const updateEstudiante = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.error('❌ Errores de validación al actualizar estudiante:', JSON.stringify(errors.array(), null, 2));
      res.status(400).json({
        success: false,
        errors: errors.array(),
      });
      return;
    }

    const { id } = req.params;
    const estudiante = await service.update(id, req.body);

    res.status(200).json({
      success: true,
      message: 'Estudiante actualizado exitosamente',
      data: estudiante,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al actualizar estudiante',
    });
  }
};

/**
 * DELETE /api/estudiantes/:id
 * Eliminar estudiante (soft delete)
 */
export const deleteEstudiante = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const estudiante = await service.delete(id);

    res.status(200).json({
      success: true,
      message: 'Estudiante eliminado exitosamente',
      data: estudiante,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al eliminar estudiante',
    });
  }
};

/**
 * PATCH /api/estudiantes/:id/estado
 * Cambiar estado del estudiante
 */
export const changeEstadoEstudiante = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    if (!['ACTIVO', 'INACTIVO'].includes(estado)) {
      res.status(400).json({
        success: false,
        error: 'Estado inválido. Debe ser ACTIVO o INACTIVO',
      });
      return;
    }

    const estudiante = await service.changeEstado(id, estado);

    res.status(200).json({
      success: true,
      message: 'Estado actualizado exitosamente',
      data: estudiante,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al cambiar estado',
    });
  }
};

/**
 * GET /api/estudiantes/:id/matriculas
 * Obtener estudiante con sus matrículas
 */
export const getEstudianteWithMatriculas = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const estudiante = await service.getWithMatriculas(id);

    if (!estudiante) {
      res.status(404).json({
        success: false,
        error: 'Estudiante no encontrado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: estudiante,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener matrículas',
    });
  }
};

/**
 * GET /api/estudiantes/:id/certificados
 * Obtener estudiante con sus certificados
 */
export const getEstudianteWithCertificados = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const estudiante = await service.getWithCertificados(id);

    if (!estudiante) {
      res.status(404).json({
        success: false,
        error: 'Estudiante no encontrado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: estudiante,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al obtener certificados',
    });
  }
};
