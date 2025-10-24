import { api } from './api';
import type {
  ConfiguracionInstitucionForm,
  ConfiguracionInstitucionResponse,
  ConfiguracionInstitucionListResponse,
  ConfiguracionInstitucionEstadisticas,
} from '@/types/configuracionInstitucion.types';

class ConfiguracionInstitucionService {
  /**
   * Obtener la institución activa
   */
  async getActiva(): Promise<ConfiguracionInstitucionResponse> {
    const response = await api.get<ConfiguracionInstitucionResponse>(
      '/api/configuracion-institucion/activa'
    );
    return response.data;
  }

  /**
   * Obtener lista de instituciones
   */
  async getAll(includeInactivas: boolean = false): Promise<ConfiguracionInstitucionListResponse> {
    const params = new URLSearchParams();
    if (includeInactivas) {
      params.append('includeInactivas', 'true');
    }

    const response = await api.get<ConfiguracionInstitucionListResponse>(
      `/api/configuracion-institucion?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener institución por ID
   */
  async getById(id: string): Promise<ConfiguracionInstitucionResponse> {
    const response = await api.get<ConfiguracionInstitucionResponse>(
      `/api/configuracion-institucion/${id}`
    );
    return response.data;
  }

  /**
   * Crear nueva institución
   */
  async create(data: ConfiguracionInstitucionForm): Promise<ConfiguracionInstitucionResponse> {
    const response = await api.post<ConfiguracionInstitucionResponse>(
      '/api/configuracion-institucion',
      data
    );
    return response.data;
  }

  /**
   * Actualizar institución
   */
  async update(
    id: string,
    data: Partial<ConfiguracionInstitucionForm>
  ): Promise<ConfiguracionInstitucionResponse> {
    const response = await api.put<ConfiguracionInstitucionResponse>(
      `/api/configuracion-institucion/${id}`,
      data
    );
    return response.data;
  }

  /**
   * Activar institución
   */
  async activar(id: string): Promise<ConfiguracionInstitucionResponse> {
    const response = await api.patch<ConfiguracionInstitucionResponse>(
      `/api/configuracion-institucion/${id}/activar`
    );
    return response.data;
  }

  /**
   * Eliminar institución
   */
  async delete(id: string): Promise<ConfiguracionInstitucionResponse> {
    const response = await api.delete<ConfiguracionInstitucionResponse>(
      `/api/configuracion-institucion/${id}`
    );
    return response.data;
  }

  /**
   * Obtener estadísticas
   */
  async getEstadisticas(): Promise<{ success: boolean; data: ConfiguracionInstitucionEstadisticas }> {
    const response = await api.get<{ success: boolean; data: ConfiguracionInstitucionEstadisticas }>(
      '/api/configuracion-institucion/estadisticas'
    );
    return response.data;
  }
}

export const configuracionInstitucionService = new ConfiguracionInstitucionService();
export default configuracionInstitucionService;
