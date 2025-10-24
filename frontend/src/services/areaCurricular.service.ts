import { api } from './api';
import type {
  AreaCurricularForm,
  AreaCurricularUpdate,
  AreaCurricularFilters,
  AreaCurricularResponse,
  AreasCurricularesListResponse,
  MarcarTransversalRequest,
} from '@/types/areaCurricular.types';

class AreaCurricularService {
  /**
   * Obtener todas las áreas curriculares
   */
  async getAll(filters?: AreaCurricularFilters): Promise<AreasCurricularesListResponse> {
    const params = new URLSearchParams();
    
    if (filters?.ordenar !== undefined) {
      params.append('ordenar', filters.ordenar.toString());
    }

    const response = await api.get<AreasCurricularesListResponse>(
      `/api/areas-curriculares?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener áreas curriculares activas
   */
  async getActivas(): Promise<AreasCurricularesListResponse> {
    const response = await api.get<AreasCurricularesListResponse>('/api/areas-curriculares/activas');
    return response.data;
  }

  /**
   * Obtener competencias transversales
   */
  async getTransversales(activo?: boolean): Promise<AreasCurricularesListResponse> {
    const params = new URLSearchParams();
    
    if (activo !== undefined) {
      params.append('activo', activo.toString());
    }

    const response = await api.get<AreasCurricularesListResponse>(
      `/api/areas-curriculares/transversales?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener áreas NO transversales
   */
  async getNoTransversales(activo?: boolean): Promise<AreasCurricularesListResponse> {
    const params = new URLSearchParams();
    
    if (activo !== undefined) {
      params.append('activo', activo.toString());
    }

    const response = await api.get<AreasCurricularesListResponse>(
      `/api/areas-curriculares/no-transversales?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener área curricular por ID
   */
  async getById(id: string): Promise<AreaCurricularResponse> {
    const response = await api.get<AreaCurricularResponse>(`/api/areas-curriculares/${id}`);
    return response.data;
  }

  /**
   * Obtener área curricular con currículo asignado
   */
  async getWithCurriculo(id: string, anioLectivoId?: string): Promise<AreaCurricularResponse> {
    const params = new URLSearchParams();
    
    if (anioLectivoId) params.append('anioLectivoId', anioLectivoId);

    const response = await api.get<AreaCurricularResponse>(
      `/api/areas-curriculares/${id}/curriculo?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Crear nueva área curricular
   */
  async create(data: AreaCurricularForm): Promise<AreaCurricularResponse> {
    const response = await api.post<AreaCurricularResponse>('/api/areas-curriculares', data);
    return response.data;
  }

  /**
   * Actualizar área curricular
   */
  async update(id: string, data: AreaCurricularUpdate): Promise<AreaCurricularResponse> {
    const response = await api.put<AreaCurricularResponse>(`/api/areas-curriculares/${id}`, data);
    return response.data;
  }

  /**
   * Eliminar área curricular (soft delete)
   */
  async delete(id: string): Promise<AreaCurricularResponse> {
    const response = await api.delete<AreaCurricularResponse>(`/api/areas-curriculares/${id}`);
    return response.data;
  }

  /**
   * Marcar/Desmarcar como competencia transversal
   */
  async marcarTransversal(id: string, esTransversal: boolean): Promise<AreaCurricularResponse> {
    const data: MarcarTransversalRequest = { esTransversal };
    const response = await api.patch<AreaCurricularResponse>(
      `/api/areas-curriculares/${id}/transversal`,
      data
    );
    return response.data;
  }

  /**
   * Activar/Desactivar área curricular
   */
  async toggleActivo(id: string): Promise<AreaCurricularResponse> {
    const response = await api.patch<AreaCurricularResponse>(
      `/api/areas-curriculares/${id}/toggle-activo`
    );
    return response.data;
  }
}

export const areaCurricularService = new AreaCurricularService();
export default areaCurricularService;
