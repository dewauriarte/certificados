import { api } from './api';
import type {
  GradoForm,
  GradoUpdate,
  GradoFilters,
  GradoResponse,
  GradosListResponse,
} from '@/types/grado.types';

class GradoService {
  /**
   * Obtener todos los grados
   */
  async getAll(filters?: GradoFilters): Promise<GradosListResponse> {
    const params = new URLSearchParams();
    
    if (filters?.includeNivel !== undefined) {
      params.append('includeNivel', filters.includeNivel.toString());
    }

    const response = await api.get<GradosListResponse>(
      `/api/grados?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener grados activos
   */
  async getActivos(): Promise<GradosListResponse> {
    const response = await api.get<GradosListResponse>('/api/grados/activos');
    return response.data;
  }

  /**
   * Obtener grados por nivel educativo
   */
  async getByNivel(nivelId: string, includeInactivos?: boolean): Promise<GradosListResponse> {
    const params = new URLSearchParams();
    
    if (includeInactivos !== undefined) {
      params.append('includeInactivos', includeInactivos.toString());
    }

    const response = await api.get<GradosListResponse>(
      `/api/grados/nivel/${nivelId}?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener grado por ID
   */
  async getById(id: string): Promise<GradoResponse> {
    const response = await api.get<GradoResponse>(`/api/grados/${id}`);
    return response.data;
  }

  /**
   * Obtener grado con currículo asignado
   */
  async getWithCurriculo(id: string, anioLectivoId?: string): Promise<GradoResponse> {
    const params = new URLSearchParams();
    
    if (anioLectivoId) params.append('anioLectivoId', anioLectivoId);

    const response = await api.get<GradoResponse>(
      `/api/grados/${id}/curriculo?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Crear nuevo grado
   */
  async create(data: GradoForm): Promise<GradoResponse> {
    const response = await api.post<GradoResponse>('/api/grados', data);
    return response.data;
  }

  /**
   * Actualizar grado
   */
  async update(id: string, data: GradoUpdate): Promise<GradoResponse> {
    const response = await api.put<GradoResponse>(`/api/grados/${id}`, data);
    return response.data;
  }

  /**
   * Eliminar grado (soft delete)
   */
  async delete(id: string): Promise<GradoResponse> {
    const response = await api.delete<GradoResponse>(`/api/grados/${id}`);
    return response.data;
  }

  /**
   * Activar/Desactivar grado
   */
  async toggleActivo(id: string): Promise<GradoResponse> {
    const response = await api.patch<GradoResponse>(`/api/grados/${id}/toggle-activo`);
    return response.data;
  }
}

export const gradoService = new GradoService();
export default gradoService;
