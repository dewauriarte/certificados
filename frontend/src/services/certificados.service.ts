import { api } from './api';
import type {
  Certificado,
  CertificadoWithDetails,
  CertificadoFilters,
  CertificadoForm,
  CertificadosListResponse,
  CertificadoResponse,
  CertificadoEstadisticas,
} from '@/types/certificado.types';

class CertificadosService {
  /**
   * Obtener lista de certificados con filtros y paginación
   */
  async getAll(filters?: CertificadoFilters): Promise<CertificadosListResponse> {
    const params = new URLSearchParams();

    if (filters?.codigovirtual) params.append('codigovirtual', filters.codigovirtual);
    if (filters?.numero) params.append('numero', filters.numero);
    if (filters?.dni) params.append('dni', filters.dni);
    if (filters?.estudiante) params.append('estudiante', filters.estudiante);
    if (filters?.estado) params.append('estado', filters.estado);
    if (filters?.fechadesde) params.append('fechadesde', filters.fechadesde);
    if (filters?.fechahasta) params.append('fechahasta', filters.fechahasta);
    if (filters?.anio) params.append('anio', filters.anio.toString());
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await api.get<CertificadosListResponse>(
      `/api/certificados?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Buscar certificados por texto
   */
  async search(query: string, filters?: CertificadoFilters): Promise<CertificadosListResponse> {
    const params = new URLSearchParams({ q: query });

    if (filters?.estado) params.append('estado', filters.estado);
    if (filters?.fechadesde) params.append('fechadesde', filters.fechadesde);
    if (filters?.fechahasta) params.append('fechahasta', filters.fechahasta);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await api.get<CertificadosListResponse>(
      `/api/certificados/search?${params.toString()}`
    );
    return response.data;
  }

  /**
   * Obtener certificado por ID
   */
  async getById(id: string): Promise<CertificadoResponse> {
    const response = await api.get<CertificadoResponse>(`/api/certificados/${id}`);
    return response.data;
  }

  /**
   * Obtener certificado por código virtual
   */
  async getByCodigoVirtual(codigoVirtual: string): Promise<CertificadoResponse> {
    const response = await api.get<CertificadoResponse>(
      `/api/certificados/codigo/${codigoVirtual}`
    );
    return response.data;
  }

  /**
   * Obtener certificado con sus detalles completos
   */
  async getWithDetails(id: string): Promise<{ success: boolean; data: CertificadoWithDetails }> {
    const response = await api.get<{ success: boolean; data: CertificadoWithDetails }>(
      `/api/certificados/${id}/detalles`
    );
    return response.data;
  }

  /**
   * Crear nuevo certificado
   */
  async create(data: CertificadoForm): Promise<CertificadoResponse> {
    const response = await api.post<CertificadoResponse>('/api/certificados', data);
    return response.data;
  }

  /**
   * Actualizar certificado
   */
  async update(id: string, data: Partial<CertificadoForm>): Promise<CertificadoResponse> {
    const response = await api.put<CertificadoResponse>(`/api/certificados/${id}`, data);
    return response.data;
  }

  /**
   * Anular certificado
   */
  async anular(id: string, motivo: string): Promise<CertificadoResponse> {
    const response = await api.patch<CertificadoResponse>(`/api/certificados/${id}/anular`, {
      motivo,
    });
    return response.data;
  }

  /**
   * Generar PDF del certificado
   */
  async generarPdf(id: string): Promise<{ success: boolean; url: string }> {
    const response = await api.post<{ success: boolean; url: string }>(
      `/api/certificados/${id}/generar-pdf`
    );
    return response.data;
  }

  /**
   * Descargar PDF del certificado
   */
  async descargarPdf(id: string): Promise<Blob> {
    const response = await api.get(`/api/certificados/${id}/pdf`, {
      responseType: 'blob',
    });
    return response.data;
  }

  /**
   * Obtener estadísticas de certificados
   */
  async getEstadisticas(): Promise<{ success: boolean; data: CertificadoEstadisticas }> {
    const response = await api.get<{ success: boolean; data: CertificadoEstadisticas }>(
      '/api/certificados/estadisticas'
    );
    return response.data;
  }

  /**
   * Eliminar certificado (solo administradores)
   */
  async delete(id: string): Promise<CertificadoResponse> {
    const response = await api.delete<CertificadoResponse>(`/api/certificados/${id}`);
    return response.data;
  }
}

export const certificadosService = new CertificadosService();

