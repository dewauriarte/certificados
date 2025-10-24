import { areacurricular } from '@prisma/client';
import { AreaCurricularRepository } from '../repositories/areaCurricular.repository';

interface CreateAreaCurricularData {
  codigo: string;
  nombre: string;
  orden: number;
  escompetenciatransversal?: boolean;
  activo?: boolean;
}

interface UpdateAreaCurricularData {
  codigo?: string;
  nombre?: string;
  orden?: number;
  escompetenciatransversal?: boolean;
  activo?: boolean;
}

export class AreaCurricularService {
  private repository: AreaCurricularRepository;

  constructor() {
    this.repository = new AreaCurricularRepository();
  }

  /**
   * Obtener todas las áreas curriculares
   */
  async getAll(institucionId: string, ordenar: boolean = true): Promise<areacurricular[]> {
    return this.repository.findByInstitucion(institucionId, { ordenarPorOrden: ordenar });
  }

  /**
   * Obtener área curricular por ID
   */
  async getById(id: string): Promise<areacurricular | null> {
    return this.repository.findById(id);
  }

  /**
   * Obtener áreas curriculares activas
   */
  async getActivas(institucionId: string): Promise<areacurricular[]> {
    return this.repository.findActivas(institucionId);
  }

  /**
   * Obtener competencias transversales
   */
  async getTransversales(institucionId: string, activo: boolean = true): Promise<areacurricular[]> {
    return this.repository.findTransversales(institucionId, activo);
  }

  /**
   * Obtener áreas NO transversales
   */
  async getNoTransversales(institucionId: string, activo: boolean = true): Promise<areacurricular[]> {
    return this.repository.findNoTransversales(institucionId, activo);
  }

  /**
   * Obtener área con currículo asignado
   */
  async getWithCurriculo(areaId: string, anioLectivoId?: string): Promise<any> {
    return this.repository.findWithCurriculo(areaId, anioLectivoId);
  }

  /**
   * Crear nueva área curricular
   */
  async create(data: CreateAreaCurricularData, institucionId: string): Promise<areacurricular> {
    // Validar que el código sea único
    const existente = await this.repository.findByCodigo(data.codigo, institucionId);
    if (existente) {
      throw new Error('Ya existe un área curricular con este código en la institución');
    }

    // Validar código (alfanumérico, sin espacios)
    if (!/^[A-Za-z0-9_-]+$/.test(data.codigo)) {
      throw new Error('El código solo puede contener letras, números, guiones y guiones bajos');
    }

    // Validar nombre (mínimo 3 caracteres)
    if (data.nombre.trim().length < 3) {
      throw new Error('El nombre debe tener al menos 3 caracteres');
    }

    // Crear área curricular (institucion_id se asigna automáticamente por BD)
    return this.repository.create({
      ...data,
      codigo: data.codigo.toUpperCase(),
      nombre: data.nombre.trim(),
      escompetenciatransversal: data.escompetenciatransversal ?? false,
      activo: data.activo ?? true,
    });
  }

  /**
   * Actualizar área curricular
   */
  async update(id: string, data: UpdateAreaCurricularData): Promise<areacurricular> {
    const area = await this.repository.findById(id);
    if (!area) {
      throw new Error('Área curricular no encontrada');
    }

    if (!area.institucion_id) {
      throw new Error('El área curricular no tiene institución asignada');
    }

    // Si se actualiza el código, validar que sea único
    if (data.codigo && data.codigo !== area.codigo) {
      const existente = await this.repository.findByCodigo(data.codigo, area.institucion_id);
      if (existente) {
        throw new Error('Ya existe un área curricular con este código en la institución');
      }

      // Validar formato del código
      if (!/^[A-Za-z0-9_-]+$/.test(data.codigo)) {
        throw new Error('El código solo puede contener letras, números, guiones y guiones bajos');
      }
    }

    // Validar nombre si se proporciona
    if (data.nombre && data.nombre.trim().length < 3) {
      throw new Error('El nombre debe tener al menos 3 caracteres');
    }

    const updateData: any = { ...data };
    if (data.codigo) {
      updateData.codigo = data.codigo.toUpperCase();
    }
    if (data.nombre) {
      updateData.nombre = data.nombre.trim();
    }

    return this.repository.update(id, updateData);
  }

  /**
   * Marcar como competencia transversal
   */
  async marcarTransversal(id: string, esTransversal: boolean): Promise<areacurricular> {
    const area = await this.repository.findById(id);
    if (!area) {
      throw new Error('Área curricular no encontrada');
    }

    return this.repository.update(id, { escompetenciatransversal: esTransversal });
  }

  /**
   * Eliminar área curricular (soft delete)
   */
  async delete(id: string): Promise<areacurricular> {
    const area = await this.repository.findById(id);
    if (!area) {
      throw new Error('Área curricular no encontrada');
    }

    // Verificar si el área tiene currículo asignado
    const areaConCurriculo = await this.repository.findWithCurriculo(id);
    if (areaConCurriculo?.curriculogrado?.length > 0) {
      throw new Error('No se puede eliminar un área curricular que está asignada a grados');
    }

    return this.repository.delete(id, true);
  }

  /**
   * Activar/Desactivar área curricular
   */
  async toggleActivo(id: string): Promise<areacurricular> {
    const area = await this.repository.findById(id);
    if (!area) {
      throw new Error('Área curricular no encontrada');
    }

    return this.repository.update(id, { activo: !area.activo });
  }

  /**
   * Contar áreas curriculares
   */
  async count(
    institucionId: string,
    options?: { activo?: boolean; transversal?: boolean }
  ): Promise<number> {
    return this.repository.countByInstitucion(institucionId, options);
  }
}

export default AreaCurricularService;
