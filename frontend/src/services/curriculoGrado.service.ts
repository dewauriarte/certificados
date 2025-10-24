import { api } from './api';
import type {
  CurriculoGradoFilters,
  CurriculoGradoListResponse,
  AsignarAreasRequest,
  AsignarAreasResponse,
  ActualizarOrdenesRequest,
  CopiarCurriculoRequest,
  CopiarCurriculoResponse,
} from '@/types/curriculoGrado.types';

class CurriculoGradoService {
  /**
   * Obtener currículo por grado y año lectivo
   */
  async getByGradoAndAnio(
    gradoId: string,
    anioId: string,
    filters?: CurriculoGradoFilters
  ): Promise<CurriculoGradoListResponse> {
    const params = new URLSearchParams();
    
    if (filters?.includeRelations !== undefined) {
      params.append('includeRelations', filters.includeRelations.toString());
    }

    const response = await api.get<CurriculoGradoListResponse>(
      `/api/curriculo/${gradoId}/${anioId}?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener currículo por grado (todos los años)
   */
  async getByGrado(gradoId: string, activo?: boolean): Promise<CurriculoGradoListResponse> {
    const params = new URLSearchParams();
    
    if (activo !== undefined) {
      params.append('activo', activo.toString());
    }

    const response = await api.get<CurriculoGradoListResponse>(
      `/api/curriculo/grado/${gradoId}?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener currículo por área curricular
   */
  async getByArea(areaId: string, anioLectivoId?: string): Promise<CurriculoGradoListResponse> {
    const params = new URLSearchParams();
    
    if (anioLectivoId) params.append('anioLectivoId', anioLectivoId);

    const response = await api.get<CurriculoGradoListResponse>(
      `/api/curriculo/area/${areaId}?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener currículo por año lectivo
   */
  async getByAnioLectivo(
    anioLectivoId: string,
    includeRelations?: boolean
  ): Promise<CurriculoGradoListResponse> {
    const params = new URLSearchParams();
    
    if (includeRelations !== undefined) {
      params.append('includeRelations', includeRelations.toString());
    }

    const response = await api.get<CurriculoGradoListResponse>(
      `/api/curriculo/anio/${anioLectivoId}?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Asignar múltiples áreas a un grado
   */
  async asignarAreas(data: AsignarAreasRequest): Promise<AsignarAreasResponse> {
    const response = await api.post<AsignarAreasResponse>('/api/curriculo/asignar', data);
    return response.data;
  }

  /**
   * Eliminar una asignación específica
   */
  async eliminarAsignacion(id: string): Promise<{ success: boolean; message: string }> {
    const response = await api.delete<{ success: boolean; message: string }>(
      `/api/curriculo/${id}`
    );
    return response.data;
  }

  /**
   * Actualizar órdenes de áreas
   */
  async actualizarOrdenes(data: ActualizarOrdenesRequest): Promise<{ success: boolean; message: string }> {
    const response = await api.put<{ success: boolean; message: string }>(
      '/api/curriculo/ordenes',
      data
    );
    return response.data;
  }

  /**
   * Reemplazar currículo completo de un grado y año
   */
  async reemplazarCurriculo(data: AsignarAreasRequest): Promise<AsignarAreasResponse> {
    const response = await api.put<AsignarAreasResponse>('/api/curriculo/reemplazar', data);
    return response.data;
  }

  /**
   * Copiar currículo de un año a otro
   */
  async copiarCurriculo(data: CopiarCurriculoRequest): Promise<CopiarCurriculoResponse> {
    const response = await api.post<CopiarCurriculoResponse>('/api/curriculo/copiar', data);
    return response.data;
  }
}

export const curriculoGradoService = new CurriculoGradoService();
export default curriculoGradoService;
