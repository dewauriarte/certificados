/**
 * Tipos para el módulo de Certificados
 */

export interface Certificado {
  id: string;
  institucion_id: string;
  codigovirtual: string;
  numero: string | null;
  estudiante_id: string;
  fechaemision: string; // DATE
  horaemision: string; // TIME
  lugaremision: string;
  gradoscompletados: string[] | null;
  situacionfinal: string | null;
  promediogeneral: number | null;
  urlpdf: string | null;
  hashpdf: string | null;
  urlqr: string | null;
  observacionretiros: string | null;
  observaciontraslados: string | null;
  observacionsiagie: string | null;
  observacionpruebasubicacion: string | null;
  observacionconvalidacion: string | null;
  observacionotros: string | null;
  ordenmerito: number | null;
  estado: 'EMITIDO' | 'ANULADO' | 'RECTIFICADO';
  version: number;
  esrectificacion: boolean;
  certificadoanterior_id: string | null;
  motivorectificacion: string | null;
  usuarioemision_id: string | null;
  fechacreacion: string;
  usuarioanulacion_id: string | null;
  fechaanulacion: string | null;
  motivoanulacion: string | null;
  
  // Datos relacionados (si se incluyen con JOIN)
  estudiante?: {
    id: string;
    dni: string;
    nombrecompleto: string;
    apellidopaterno: string;
    apellidomaterno: string;
    nombres: string;
  };
  usuarioemision?: {
    id: string;
    nombre: string;
    email: string;
  };
}

export interface CertificadoDetalle {
  id: string;
  certificado_id: string;
  aniolectivo_id: string;
  grado_id: string;
  situacionfinal: string | null;
  observaciones: string | null;
  orden: number;
  
  // Datos relacionados
  aniolectivo?: {
    id: string;
    anio: number;
  };
  grado?: {
    id: string;
    nombre: string;
    numero: number;
  };
}

export interface CertificadoWithDetails extends Certificado {
  detalles: CertificadoDetalle[];
}

export interface CertificadoFilters {
  codigovirtual?: string;
  numero?: string;
  dni?: string;
  estudiante?: string; // nombre del estudiante
  estado?: string;
  fechadesde?: string;
  fechahasta?: string;
  anio?: number;
  page?: number;
  limit?: number;
}

export interface CertificadoForm {
  estudiante_id: string;
  fechaemision: string;
  horaemision: string;
  lugaremision: string;
  gradoscompletados?: string[];
  situacionfinal?: string;
  promediogeneral?: number;
  observacionretiros?: string;
  observaciontraslados?: string;
  observacionsiagie?: string;
  observacionpruebasubicacion?: string;
  observacionconvalidacion?: string;
  observacionotros?: string;
  ordenmerito?: number;
}

export interface CertificadosListResponse {
  success: boolean;
  data: Certificado[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CertificadoResponse {
  success: boolean;
  data: Certificado;
  message?: string;
}

export interface CertificadoEstadisticas {
  total: number;
  emitidos: number;
  anulados: number;
  rectificados: number;
  esteMes: number;
  esteAnio: number;
}

