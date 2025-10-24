import { grado } from '@prisma/client';
import { GradoRepository } from '../repositories/grado.repository';
import { NivelEducativoRepository } from '../repositories/nivelEducativo.repository';

interface CreateGradoData {
  nivel_id: string;
  numero: number;
  nombre: string;
  nombrecorto?: string;
  orden: number;
  activo?: boolean;
}

interface UpdateGradoData {
  nivel_id?: string;
  nombre?: string;
  nombrecorto?: string;
  orden?: number;
  activo?: boolean;
}

export class GradoService {
  private repository: GradoRepository;
  private nivelRepository: NivelEducativoRepository;

  constructor() {
    this.repository = new GradoRepository();
    this.nivelRepository = new NivelEducativoRepository();
  }

  /**
   * Obtener todos los grados
   */
  async getAll(institucionId: string, includeNivel: boolean = false): Promise<any[]> {
    return this.repository.findByInstitucion(institucionId, { includeNivel });
  }

  /**
   * Obtener grado por ID
   */
  async getById(id: string): Promise<grado | null> {
    return this.repository.findById(id);
  }

  /**
   * Obtener grados activos
   */
  async getActivos(institucionId: string): Promise<grado[]> {
    return this.repository.findActivos(institucionId);
  }

  /**
   * Obtener grados por nivel educativo
   */
  async getByNivel(nivelId: string, includeInactivos: boolean = false): Promise<grado[]> {
    return this.repository.findByNivel(nivelId, includeInactivos);
  }

  /**
   * Obtener grado con currículo asignado
   */
  async getWithCurriculo(gradoId: string, anioLectivoId?: string): Promise<any> {
    return this.repository.findWithCurriculo(gradoId, anioLectivoId);
  }

  /**
   * Crear nuevo grado
   */
  async create(data: CreateGradoData, institucionId: string): Promise<grado> {
    // Validar número de grado (flexibles, no restringido a 1-10)
    if (data.numero < 1) {
      throw new Error('El número de grado debe ser mayor a 0');
    }

    // Validar que no exista el número de grado
    const existente = await this.repository.findByNumero(data.numero, institucionId);
    if (existente) {
      throw new Error('Ya existe un grado con este número en la institución');
    }

    // Validar que existe el nivel educativo
    const nivel = await this.nivelRepository.findById(data.nivel_id);
    if (!nivel) {
      throw new Error('El nivel educativo no existe');
    }

    // Validar que el nivel pertenece a la misma institución
    if (nivel.institucion_id !== institucionId) {
      throw new Error('El nivel educativo no pertenece a la misma institución');
    }

    // Crear grado (institucion_id se asigna automáticamente por BD)
    return this.repository.create({
      ...data,
      activo: data.activo ?? true,
    });
  }

  /**
   * Actualizar grado
   */
  async update(id: string, data: UpdateGradoData): Promise<grado> {
    const grado = await this.repository.findById(id);
    if (!grado) {
      throw new Error('Grado no encontrado');
    }

    // Si se actualiza el nivel, validar que existe
    if (data.nivel_id) {
      const nivel = await this.nivelRepository.findById(data.nivel_id);
      if (!nivel) {
        throw new Error('El nivel educativo no existe');
      }

      // Validar que el nivel pertenece a la misma institución
      if (nivel.institucion_id !== grado.institucion_id) {
        throw new Error('El nivel educativo no pertenece a la misma institución');
      }
    }

    return this.repository.update(id, data);
  }

  /**
   * Eliminar grado (soft delete)
   */
  async delete(id: string): Promise<grado> {
    const grado = await this.repository.findById(id);
    if (!grado) {
      throw new Error('Grado no encontrado');
    }

    // Verificar si el grado tiene currículo asignado
    const gradoConCurriculo = await this.repository.findWithCurriculo(id);
    if (gradoConCurriculo?.curriculogrado?.length > 0) {
      throw new Error('No se puede eliminar un grado que tiene currículo asignado');
    }

    return this.repository.delete(id, true);
  }

  /**
   * Activar/Desactivar grado
   */
  async toggleActivo(id: string): Promise<grado> {
    const grado = await this.repository.findById(id);
    if (!grado) {
      throw new Error('Grado no encontrado');
    }

    return this.repository.update(id, { activo: !grado.activo });
  }

  /**
   * Contar grados
   */
  async count(institucionId: string, activo?: boolean): Promise<number> {
    return this.repository.countByInstitucion(institucionId, activo);
  }

  /**
   * Contar grados por nivel
   */
  async countByNivel(nivelId: string, activo: boolean = true): Promise<number> {
    return this.repository.countByNivel(nivelId, activo);
  }
}

export default GradoService;
