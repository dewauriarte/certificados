/**
 * Tipos para el módulo de Currículo por Grado
 */

import type { AreaCurricular } from './areaCurricular.types';
import type { Grado } from './grado.types';
import type { AnioLectivo } from './anioLectivo.types';

export interface CurriculoGrado {
  id: string;
  area_id: string;
  grado_id: string;
  aniolectivo_id: string;
  orden: number;
  activo: boolean;
}

export interface CurriculoGradoWithRelations extends CurriculoGrado {
  areacurricular?: AreaCurricular;
  grado?: Grado & {
    niveleducativo?: {
      id: string;
      nombre: string;
      codigo: string;
    };
  };
  aniolectivo?: AnioLectivo;
}

export interface AsignarAreaData {
  area_id: string;
  orden: number;
}

export interface AsignarAreasRequest {
  grado_id: string;
  aniolectivo_id: string;
  areas: AsignarAreaData[];
}

export interface ActualizarOrdenData {
  curriculo_id: string;
  orden: number;
}

export interface ActualizarOrdenesRequest {
  grado_id: string;
  aniolectivo_id: string;
  ordenes: ActualizarOrdenData[];
}

export interface CopiarCurriculoRequest {
  anioOrigenId: string;
  anioDestinoId: string;
}

export interface CurriculoGradoFilters {
  includeRelations?: boolean;
  activo?: boolean;
  anioLectivoId?: string;
}

export interface CurriculoGradoResponse {
  success: boolean;
  data: CurriculoGrado | CurriculoGradoWithRelations;
  message?: string;
}

export interface CurriculoGradoListResponse {
  success: boolean;
  data: (CurriculoGrado | CurriculoGradoWithRelations)[];
  message?: string;
}

export interface AsignarAreasResponse {
  success: boolean;
  data: CurriculoGrado[];
  message?: string;
}

export interface CopiarCurriculoResponse {
  success: boolean;
  message: string;
  total: number;
}

export interface CurriculoGradoTableData {
  gradoNombre: string;
  areas: {
    id: string;
    nombre: string;
    codigo: string;
    orden: number;
    esTransversal: boolean;
  }[];
}
