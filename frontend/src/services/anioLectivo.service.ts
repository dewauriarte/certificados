import { api } from './api';
import type {
  AnioLectivoForm,
  AnioLectivoUpdate,
  AnioLectivoFilters,
  AnioLectivoResponse,
  AniosLectivosListResponse,
} from '@/types/anioLectivo.types';

class AnioLectivoService {
  /**
   * Obtener todos los años lectivos
   */
  async getAll(filters?: AnioLectivoFilters): Promise<AniosLectivosListResponse> {
    const params = new URLSearchParams();
    
    if (filters?.orden) params.append('orden', filters.orden);

    const response = await api.get<AniosLectivosListResponse>(
      `/api/anios-lectivos?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener el año lectivo activo
   */
  async getActivo(): Promise<AnioLectivoResponse> {
    const response = await api.get<AnioLectivoResponse>('/api/anios-lectivos/activo');
    return response.data;
  }

  /**
   * Obtener año lectivo por ID
   */
  async getById(id: string): Promise<AnioLectivoResponse> {
    const response = await api.get<AnioLectivoResponse>(`/api/anios-lectivos/${id}`);
    return response.data;
  }

  /**
   * Crear nuevo año lectivo
   */
  async create(data: AnioLectivoForm): Promise<AnioLectivoResponse> {
    const response = await api.post<AnioLectivoResponse>('/api/anios-lectivos', data);
    return response.data;
  }

  /**
   * Actualizar año lectivo
   */
  async update(id: string, data: AnioLectivoUpdate): Promise<AnioLectivoResponse> {
    const response = await api.put<AnioLectivoResponse>(`/api/anios-lectivos/${id}`, data);
    return response.data;
  }

  /**
   * Eliminar año lectivo (soft delete)
   */
  async delete(id: string): Promise<AnioLectivoResponse> {
    const response = await api.delete<AnioLectivoResponse>(`/api/anios-lectivos/${id}`);
    return response.data;
  }

  /**
   * Activar un año lectivo (desactiva los demás)
   */
  async activar(id: string): Promise<AnioLectivoResponse> {
    const response = await api.patch<AnioLectivoResponse>(
      `/api/anios-lectivos/${id}/activar`
    );
    return response.data;
  }

  /**
   * Desactivar un año lectivo
   */
  async desactivar(id: string): Promise<AnioLectivoResponse> {
    const response = await api.patch<AnioLectivoResponse>(
      `/api/anios-lectivos/${id}/desactivar`
    );
    return response.data;
  }
}

export const anioLectivoService = new AnioLectivoService();
export default anioLectivoService;
