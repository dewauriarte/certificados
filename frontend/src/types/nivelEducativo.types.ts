/**
 * Tipos para el módulo de Niveles Educativos
 */

import type { Grado } from './grado.types';

export interface NivelEducativo {
  id: string;
  institucion_id: string;
  codigo: string;
  nombre: string;
  descripcion?: string;
  orden: number;
  activo: boolean;
}

export interface NivelEducativoWithGrados extends NivelEducativo {
  grado?: Grado[];
}

export interface NivelEducativoForm {
  codigo: string;
  nombre: string;
  descripcion?: string;
  orden: number;
  activo?: boolean;
}

export interface NivelEducativoUpdate {
  codigo?: string;
  nombre?: string;
  descripcion?: string;
  orden?: number;
  activo?: boolean;
}

export interface NivelEducativoFilters {
  includeGrados?: boolean;
  activo?: boolean;
}

export interface NivelEducativoResponse {
  success: boolean;
  data: NivelEducativo | NivelEducativoWithGrados;
  message?: string;
}

export interface NivelesEducativosListResponse {
  success: boolean;
  data: (NivelEducativo | NivelEducativoWithGrados)[];
}

export interface NivelEducativoWithStats extends NivelEducativoWithGrados {
  totalGrados?: number;
  totalEstudiantes?: number;
}
