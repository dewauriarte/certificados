import { api } from './api';
import type {
  EstudianteForm,
  EstudianteFilters,
  EstudianteResponse,
  EstudiantesListResponse,
  EstudianteWithSolicitudes,
  EstudianteWithCertificados,
} from '@/types/estudiante.types';

class EstudiantesService {
  /**
   * Obtener lista de estudiantes con filtros y paginación
   */
  async getAll(filters?: EstudianteFilters): Promise<EstudiantesListResponse> {
    const params = new URLSearchParams();
    
    if (filters?.nombre) params.append('nombre', filters.nombre);
    if (filters?.dni) params.append('dni', filters.dni);
    if (filters?.estado) params.append('estado', filters.estado);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await api.get<EstudiantesListResponse>(
      `/api/estudiantes?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Buscar estudiantes
   */
  async search(query: string, filters?: EstudianteFilters): Promise<EstudiantesListResponse> {
    const params = new URLSearchParams({ q: query });
    
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await api.get<EstudiantesListResponse>(
      `/api/estudiantes/search?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener estudiante por ID
   */
  async getById(id: string): Promise<EstudianteResponse> {
    const response = await api.get<EstudianteResponse>(`/api/estudiantes/${id}`);
    return response.data;
  }

  /**
   * Crear nuevo estudiante
   */
  async create(data: EstudianteForm): Promise<EstudianteResponse> {
    const response = await api.post<EstudianteResponse>('/api/estudiantes', data);
    return response.data;
  }

  /**
   * Actualizar estudiante
   */
  async update(id: string, data: Partial<EstudianteForm>): Promise<EstudianteResponse> {
    const response = await api.put<EstudianteResponse>(`/api/estudiantes/${id}`, data);
    return response.data;
  }

  /**
   * Eliminar estudiante (soft delete)
   */
  async delete(id: string): Promise<EstudianteResponse> {
    const response = await api.delete<EstudianteResponse>(`/api/estudiantes/${id}`);
    return response.data;
  }

  /**
   * Cambiar estado del estudiante
   */
  async changeEstado(id: string, estado: 'ACTIVO' | 'INACTIVO'): Promise<EstudianteResponse> {
    const response = await api.patch<EstudianteResponse>(
      `/api/estudiantes/${id}/estado`,
      { estado }
    );
    return response.data;
  }

  /**
   * Obtener estudiante con sus solicitudes
   */
  async getWithSolicitudes(id: string): Promise<{ success: boolean; data: EstudianteWithSolicitudes }> {
    const response = await api.get<{ success: boolean; data: EstudianteWithSolicitudes }>(
      `/api/estudiantes/${id}/solicitudes`
    );
    return response.data;
  }

  /**
   * Obtener estudiante con sus certificados
   */
  async getWithCertificados(id: string): Promise<{ success: boolean; data: EstudianteWithCertificados }> {
    const response = await api.get<{ success: boolean; data: EstudianteWithCertificados }>(
      `/api/estudiantes/${id}/certificados`
    );
    return response.data;
  }
}

export const estudiantesService = new EstudiantesService();
export default estudiantesService;
