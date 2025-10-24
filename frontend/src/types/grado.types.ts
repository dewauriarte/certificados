/**
 * Tipos para el módulo de Grados
 */

import type { NivelEducativo } from './nivelEducativo.types';
import type { CurriculoGrado } from './curriculoGrado.types';

export interface Grado {
  id: string;
  institucion_id: string;
  nivel_id: string;
  numero: number;
  nombre: string;
  nombrecorto?: string;
  orden: number;
  activo: boolean;
}

export interface GradoWithNivel extends Grado {
  niveleducativo?: NivelEducativo;
}

export interface GradoWithCurriculo extends Grado {
  curriculogrado?: CurriculoGrado[];
}

export interface GradoForm {
  nivel_id: string;
  numero: number;
  nombre: string;
  nombrecorto?: string;
  orden: number;
  activo?: boolean;
}

export interface GradoUpdate {
  nivel_id?: string;
  nombre?: string;
  nombrecorto?: string;
  orden?: number;
  activo?: boolean;
}

export interface GradoFilters {
  includeNivel?: boolean;
  nivelId?: string;
  activo?: boolean;
}

export interface GradoResponse {
  success: boolean;
  data: Grado | GradoWithNivel;
  message?: string;
}

export interface GradosListResponse {
  success: boolean;
  data: (Grado | GradoWithNivel)[];
}

export interface GradoWithStats extends GradoWithNivel {
  totalEstudiantes?: number;
  totalAreas?: number;
}
