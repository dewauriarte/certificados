/**
 * Tipos para el módulo de Áreas Curriculares
 */

import type { CurriculoGrado } from './curriculoGrado.types';

export interface AreaCurricular {
  id: string;
  institucion_id: string | null;
  codigo: string;
  nombre: string;
  orden: number;
  escompetenciatransversal: boolean;
  activo: boolean;
}

export interface AreaCurricularWithCurriculo extends AreaCurricular {
  curriculogrado?: CurriculoGrado[];
}

export interface AreaCurricularForm {
  codigo: string;
  nombre: string;
  orden: number;
  escompetenciatransversal?: boolean;
  activo?: boolean;
}

export interface AreaCurricularUpdate {
  codigo?: string;
  nombre?: string;
  orden?: number;
  escompetenciatransversal?: boolean;
  activo?: boolean;
}

export interface AreaCurricularFilters {
  ordenar?: boolean;
  activo?: boolean;
  transversal?: boolean;
}

export interface AreaCurricularResponse {
  success: boolean;
  data: AreaCurricular | AreaCurricularWithCurriculo;
  message?: string;
}

export interface AreasCurricularesListResponse {
  success: boolean;
  data: (AreaCurricular | AreaCurricularWithCurriculo)[];
}

export interface AreaCurricularWithStats extends AreaCurricular {
  totalGrados?: number;
  totalAnios?: number;
}

export interface MarcarTransversalRequest {
  esTransversal: boolean;
}
