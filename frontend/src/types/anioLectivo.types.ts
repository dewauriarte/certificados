/**
 * Tipos para el módulo de Años Lectivos
 */

export interface AnioLectivo {
  id: string;
  institucion_id: string;
  anio: number;
  fechainicio: string;
  fechafin: string;
  activo: boolean;
  observaciones?: string;
}

export interface AnioLectivoForm {
  anio: number;
  fechainicio: string;
  fechafin: string;
  observaciones?: string;
  activo?: boolean;
}

export interface AnioLectivoUpdate {
  fechainicio?: string;
  fechafin?: string;
  observaciones?: string;
}

export interface AnioLectivoFilters {
  orden?: 'asc' | 'desc';
}

export interface AnioLectivoResponse {
  success: boolean;
  data: AnioLectivo;
  message?: string;
}

export interface AniosLectivosListResponse {
  success: boolean;
  data: AnioLectivo[];
}

export interface AnioLectivoWithStats extends AnioLectivo {
  totalGrados?: number;
  totalEstudiantes?: number;
  totalCertificados?: number;
}
