import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { CurriculoGradoService } from '../services/curriculoGrado.service';

const service = new CurriculoGradoService();

export const getCurriculoByGradoAndAnio = async (req: Request, res: Response): Promise<void> => {
  try {
    const { gradoId, anioId } = req.params;
    const { includeRelations } = req.query;
    const incluir = includeRelations !== 'false';
    const curriculo = await service.getByGradoAndAnio(gradoId, anioId, incluir);
    res.status(200).json({ success: true, data: curriculo });
  } catch (error) {
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Error al obtener currículo' });
  }
};

export const getCurriculoByGrado = async (req: Request, res: Response): Promise<void> => {
  try {
    const { gradoId } = req.params;
    const { activo } = req.query;
    const activoFilter = activo !== 'false';
    const curriculo = await service.getByGrado(gradoId, activoFilter);
    res.status(200).json({ success: true, data: curriculo });
  } catch (error) {
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Error al obtener currículo del grado' });
  }
};

export const getCurriculoByArea = async (req: Request, res: Response): Promise<void> => {
  try {
    const { areaId } = req.params;
    const { anioLectivoId } = req.query;
    const curriculo = await service.getByArea(areaId, anioLectivoId as string);
    res.status(200).json({ success: true, data: curriculo });
  } catch (error) {
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Error al obtener currículo del área' });
  }
};

export const getCurriculoByAnioLectivo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { anioLectivoId } = req.params;
    const { includeRelations } = req.query;
    const incluir = includeRelations !== 'false';
    const curriculo = await service.getByAnioLectivo(anioLectivoId, incluir);
    res.status(200).json({ success: true, data: curriculo });
  } catch (error) {
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Error al obtener currículo del año' });
  }
};

export const asignarAreas = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }
    const curriculo = await service.asignarAreas(req.body);
    res.status(201).json({ success: true, message: 'Áreas asignadas exitosamente', data: curriculo });
  } catch (error) {
    res.status(400).json({ success: false, error: error instanceof Error ? error.message : 'Error al asignar áreas' });
  }
};

export const eliminarAsignacion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await service.eliminarAsignacion(id);
    res.status(200).json({ success: true, message: 'Asignación eliminada exitosamente' });
  } catch (error) {
    res.status(400).json({ success: false, error: error instanceof Error ? error.message : 'Error al eliminar asignación' });
  }
};

export const actualizarOrdenes = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }
    await service.actualizarOrdenes(req.body);
    res.status(200).json({ success: true, message: 'Órdenes actualizados exitosamente' });
  } catch (error) {
    res.status(400).json({ success: false, error: error instanceof Error ? error.message : 'Error al actualizar órdenes' });
  }
};

export const reemplazarCurriculo = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ success: false, errors: errors.array() });
      return;
    }
    const curriculo = await service.reemplazarCurriculo(req.body);
    res.status(200).json({ success: true, message: 'Currículo reemplazado exitosamente', data: curriculo });
  } catch (error) {
    res.status(400).json({ success: false, error: error instanceof Error ? error.message : 'Error al reemplazar currículo' });
  }
};

export const copiarCurriculo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { anioOrigenId, anioDestinoId } = req.body;
    if (!anioOrigenId || !anioDestinoId) {
      res.status(400).json({ success: false, error: 'Se requieren anioOrigenId y anioDestinoId' });
      return;
    }
    const copias = await service.copiarCurriculo(anioOrigenId, anioDestinoId);
    res.status(200).json({ success: true, message: `Se copiaron ${copias} asignaciones exitosamente`, total: copias });
  } catch (error) {
    res.status(400).json({ success: false, error: error instanceof Error ? error.message : 'Error al copiar currículo' });
  }
};
