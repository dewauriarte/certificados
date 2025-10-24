import { curriculogrado } from '@prisma/client';
import { CurriculoGradoRepository } from '../repositories/curriculoGrado.repository';
import { GradoRepository } from '../repositories/grado.repository';
import { AreaCurricularRepository } from '../repositories/areaCurricular.repository';
import { AnioLectivoRepository } from '../repositories/anioLectivo.repository';

interface AsignarAreasData {
  grado_id: string;
  aniolectivo_id: string;
  areas: Array<{
    area_id: string;
    orden: number;
  }>;
}

interface ActualizarOrdenData {
  grado_id: string;
  aniolectivo_id: string;
  ordenes: Array<{
    curriculo_id: string;
    orden: number;
  }>;
}

export class CurriculoGradoService {
  private repository: CurriculoGradoRepository;
  private gradoRepository: GradoRepository;
  private areaRepository: AreaCurricularRepository;
  private anioLectivoRepository: AnioLectivoRepository;

  constructor() {
    this.repository = new CurriculoGradoRepository();
    this.gradoRepository = new GradoRepository();
    this.areaRepository = new AreaCurricularRepository();
    this.anioLectivoRepository = new AnioLectivoRepository();
  }

  /**
   * Obtener currículo por grado y año lectivo
   */
  async getByGradoAndAnio(
    gradoId: string,
    anioLectivoId: string,
    includeRelations: boolean = true
  ): Promise<any[]> {
    return this.repository.findByGradoAndAnio(gradoId, anioLectivoId, includeRelations);
  }

  /**
   * Obtener currículo por grado (todos los años)
   */
  async getByGrado(gradoId: string, activo: boolean = true): Promise<curriculogrado[]> {
    return this.repository.findByGrado(gradoId, activo);
  }

  /**
   * Obtener currículo por área curricular
   */
  async getByArea(areaId: string, anioLectivoId?: string): Promise<any[]> {
    return this.repository.findByArea(areaId, anioLectivoId);
  }

  /**
   * Obtener currículo por año lectivo
   */
  async getByAnioLectivo(anioLectivoId: string, includeRelations: boolean = true): Promise<any[]> {
    return this.repository.findByAnioLectivo(anioLectivoId, includeRelations);
  }

  /**
   * Asignar múltiples áreas a un grado
   */
  async asignarAreas(data: AsignarAreasData): Promise<curriculogrado[]> {
    // Validar que el grado existe
    const grado = await this.gradoRepository.findById(data.grado_id);
    if (!grado) {
      throw new Error('Grado no encontrado');
    }

    // Validar que el año lectivo existe
    const anioLectivo = await this.anioLectivoRepository.findById(data.aniolectivo_id);
    if (!anioLectivo) {
      throw new Error('Año lectivo no encontrado');
    }

    // Validar que todas las áreas existen
    for (const area of data.areas) {
      const areaExiste = await this.areaRepository.findById(area.area_id);
      if (!areaExiste) {
        throw new Error(`Área curricular ${area.area_id} no encontrada`);
      }

      // Validar que no exista duplicado
      const existe = await this.repository.existsAsignacion(
        area.area_id,
        data.grado_id,
        data.aniolectivo_id
      );
      if (existe) {
        throw new Error(`El área ${areaExiste.nombre} ya está asignada a este grado y año`);
      }
    }

    // Validar que los órdenes sean únicos y positivos
    const ordenes = data.areas.map(a => a.orden);
    if (ordenes.some(o => o < 1)) {
      throw new Error('Los órdenes deben ser mayores a 0');
    }
    const ordenesUnicos = new Set(ordenes);
    if (ordenesUnicos.size !== ordenes.length) {
      throw new Error('Los órdenes deben ser únicos');
    }

    // Asignar áreas
    return this.repository.asignarAreas(
      data.grado_id,
      data.aniolectivo_id,
      data.areas.map(a => ({ areaId: a.area_id, orden: a.orden }))
    );
  }

  /**
   * Eliminar una asignación específica
   */
  async eliminarAsignacion(id: string): Promise<void> {
    const asignacion = await this.repository.findById(id);
    if (!asignacion) {
      throw new Error('Asignación no encontrada');
    }

    await this.repository.delete(id, false); // Hard delete
  }

  /**
   * Eliminar todas las asignaciones de un grado y año
   */
  async eliminarAsignaciones(gradoId: string, anioLectivoId: string): Promise<number> {
    return this.repository.eliminarAsignaciones(gradoId, anioLectivoId);
  }

  /**
   * Actualizar órdenes de áreas
   */
  async actualizarOrdenes(data: ActualizarOrdenData): Promise<void> {
    // Validar que no haya órdenes duplicados
    const ordenes = data.ordenes.map(o => o.orden);
    const ordenesUnicos = new Set(ordenes);
    if (ordenesUnicos.size !== ordenes.length) {
      throw new Error('Los órdenes deben ser únicos');
    }

    // Validar que todos los currículos existen y pertenecen al grado y año
    for (const item of data.ordenes) {
      const curriculo = await this.repository.findById(item.curriculo_id);
      if (!curriculo) {
        throw new Error(`Currículo ${item.curriculo_id} no encontrado`);
      }
      if (curriculo.grado_id !== data.grado_id || curriculo.aniolectivo_id !== data.aniolectivo_id) {
        throw new Error('El currículo no pertenece al grado y año especificado');
      }
    }

    await this.repository.actualizarOrdenes(
      data.grado_id,
      data.aniolectivo_id,
      data.ordenes.map(o => ({ curriculoId: o.curriculo_id, orden: o.orden }))
    );
  }

  /**
   * Reemplazar currículo completo de un grado y año
   */
  async reemplazarCurriculo(data: AsignarAreasData): Promise<curriculogrado[]> {
    // Eliminar asignaciones existentes
    await this.repository.eliminarAsignaciones(data.grado_id, data.aniolectivo_id);

    // Asignar nuevas áreas
    return this.asignarAreas(data);
  }

  /**
   * Contar asignaciones por grado
   */
  async countByGrado(gradoId: string, anioLectivoId?: string): Promise<number> {
    return this.repository.countByGrado(gradoId, anioLectivoId);
  }

  /**
   * Obtener resumen de currículo por año lectivo
   */
  async getResumenByAnio(anioLectivoId: string): Promise<any[]> {
    return this.repository.getResumenByAnio(anioLectivoId);
  }

  /**
   * Copiar currículo de un año a otro
   */
  async copiarCurriculo(anioOrigenId: string, anioDestinoId: string): Promise<number> {
    // Validar que ambos años existen
    const anioOrigen = await this.anioLectivoRepository.findById(anioOrigenId);
    const anioDestino = await this.anioLectivoRepository.findById(anioDestinoId);

    if (!anioOrigen || !anioDestino) {
      throw new Error('Uno de los años lectivos no existe');
    }

    // Obtener currículo del año origen
    const curriculoOrigen = await this.repository.findByAnioLectivo(anioOrigenId, true);

    if (curriculoOrigen.length === 0) {
      throw new Error('El año origen no tiene currículo asignado');
    }

    let copias = 0;

    // Copiar asignaciones por grado
    const gradosUnicos = new Set(curriculoOrigen.map(c => c.grado_id));

    for (const gradoId of gradosUnicos) {
      const areasDelGrado = curriculoOrigen
        .filter(c => c.grado_id === gradoId)
        .map(c => ({
          area_id: c.area_id,
          orden: c.orden,
        }));

      // Verificar si ya existe currículo para este grado en el año destino
      const existente = await this.repository.findByGradoAndAnio(gradoId, anioDestinoId);
      if (existente.length > 0) {
        // Si existe, reemplazar
        await this.repository.eliminarAsignaciones(gradoId, anioDestinoId);
      }

      // Asignar áreas
      await this.repository.asignarAreas(
        gradoId,
        anioDestinoId,
        areasDelGrado.map(a => ({ areaId: a.area_id, orden: a.orden }))
      );

      copias += areasDelGrado.length;
    }

    return copias;
  }
}

export default CurriculoGradoService;
