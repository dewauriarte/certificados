import { aniolectivo } from '@prisma/client';
import { AnioLectivoRepository } from '../repositories/anioLectivo.repository';

interface CreateAnioLectivoData {
  anio: number;
  fechainicio: Date;
  fechafin: Date;
  observaciones?: string;
  activo?: boolean;
}

interface UpdateAnioLectivoData {
  fechainicio?: Date;
  fechafin?: Date;
  observaciones?: string;
}

export class AnioLectivoService {
  private repository: AnioLectivoRepository;

  constructor() {
    this.repository = new AnioLectivoRepository();
  }

  /**
   * Obtener todos los años lectivos
   */
  async getAll(institucionId: string, ordenDesc: boolean = true): Promise<aniolectivo[]> {
    return this.repository.findByInstitucion(institucionId, { ordenDesc });
  }

  /**
   * Obtener año lectivo por ID
   */
  async getById(id: string): Promise<aniolectivo | null> {
    return this.repository.findById(id);
  }

  /**
   * Obtener año lectivo activo
   */
  async getActivo(institucionId: string): Promise<aniolectivo | null> {
    return this.repository.findActivo(institucionId);
  }

  /**
   * Crear nuevo año lectivo
   */
  async create(data: CreateAnioLectivoData, institucionId: string): Promise<aniolectivo> {
    // Validar año dentro del rango 1985-2013
    if (data.anio < 1985 || data.anio > 2013) {
      throw new Error('El año lectivo debe estar entre 1985 y 2013');
    }

    // Validar que no exista el año
    const existente = await this.repository.findByAnio(data.anio, institucionId);
    if (existente) {
      throw new Error('Ya existe un año lectivo con este año en la institución');
    }

    // Convertir fechas si vienen como string
    const fechainicio = typeof data.fechainicio === 'string'
      ? new Date(data.fechainicio)
      : data.fechainicio;
    
    const fechafin = typeof data.fechafin === 'string'
      ? new Date(data.fechafin)
      : data.fechafin;

    // Validar que fechaFin > fechaInicio
    if (fechafin <= fechainicio) {
      throw new Error('La fecha de fin debe ser posterior a la fecha de inicio');
    }

    // Si se marca como activo, desactivar los demás
    if (data.activo) {
      await this.repository.updateMany(
        { institucion_id: institucionId },
        { activo: false }
      );
    }

    // Crear año lectivo (institucion_id se asigna automáticamente por BD)
    return this.repository.create({
      ...data,
      fechainicio,
      fechafin,
      activo: data.activo ?? false,
    });
  }

  /**
   * Actualizar año lectivo
   */
  async update(id: string, data: UpdateAnioLectivoData): Promise<aniolectivo> {
    const anioLectivo = await this.repository.findById(id);
    if (!anioLectivo) {
      throw new Error('Año lectivo no encontrado');
    }

    // Convertir fechas si vienen como string
    const updateData: any = { ...data };
    if (data.fechainicio) {
      updateData.fechainicio = new Date(data.fechainicio);
    }
    if (data.fechafin) {
      updateData.fechafin = new Date(data.fechafin);
    }

    // Validar que fechaFin > fechaInicio
    const fechaInicio = updateData.fechainicio || anioLectivo.fechainicio;
    const fechaFin = updateData.fechafin || anioLectivo.fechafin;
    
    if (fechaFin <= fechaInicio) {
      throw new Error('La fecha de fin debe ser posterior a la fecha de inicio');
    }

    return this.repository.update(id, updateData);
  }

  /**
   * Activar un año lectivo (desactiva los demás)
   */
  async activar(id: string, institucionId: string): Promise<aniolectivo> {
    const anioLectivo = await this.repository.findById(id);
    if (!anioLectivo) {
      throw new Error('Año lectivo no encontrado');
    }

    // Usar método del repository que maneja la transacción
    return this.repository.setActivo(id, institucionId);
  }

  /**
   * Desactivar un año lectivo
   */
  async desactivar(id: string): Promise<aniolectivo> {
    const anioLectivo = await this.repository.findById(id);
    if (!anioLectivo) {
      throw new Error('Año lectivo no encontrado');
    }

    return this.repository.update(id, { activo: false });
  }

  /**
   * Eliminar año lectivo (soft delete)
   */
  async delete(id: string): Promise<aniolectivo> {
    const anioLectivo = await this.repository.findById(id);
    if (!anioLectivo) {
      throw new Error('Año lectivo no encontrado');
    }

    // Si el año estaba activo, no permitir eliminarlo
    if (anioLectivo.activo) {
      throw new Error('No se puede eliminar un año lectivo activo. Primero desactívelo.');
    }

    return this.repository.delete(id, true);
  }

  /**
   * Contar años lectivos
   */
  async count(institucionId: string, activo?: boolean): Promise<number> {
    return this.repository.countByInstitucion(institucionId, activo);
  }

  /**
   * Buscar años lectivos en rango de fechas
   */
  async findInRange(
    institucionId: string,
    fechaInicio: Date,
    fechaFin: Date
  ): Promise<aniolectivo[]> {
    return this.repository.findInRange(institucionId, fechaInicio, fechaFin);
  }
}

export default AnioLectivoService;
