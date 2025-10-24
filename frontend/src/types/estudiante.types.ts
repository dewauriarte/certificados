/**
 * Tipos para el módulo de Estudiantes
 */

export interface Estudiante {
  id: string;
  institucion_id: string;
  dni: string;
  apellidopaterno: string;
  apellidomaterno: string;
  nombres: string;
  nombrecompleto?: string;
  fechanacimiento: string;
  lugarnacimiento?: string;
  sexo?: 'M' | 'F';
  email?: string;
  telefono?: string;
  direccion?: string;
  observaciones?: string;
  estado: 'ACTIVO' | 'INACTIVO';
  fecharegistro?: string;
  fechaactualizacion?: string;
}

export interface EstudianteForm {
  dni: string;
  apellidopaterno: string;
  apellidomaterno: string;
  nombres: string;
  fechanacimiento: string;
  lugarnacimiento?: string;
  sexo?: 'M' | 'F';
  email?: string;
  telefono?: string;
  direccion?: string;
  observaciones?: string;
}

export interface EstudianteFilters {
  nombre?: string;
  dni?: string;
  estado?: 'ACTIVO' | 'INACTIVO' | '';
  page?: number;
  limit?: number;
}

export interface EstudianteResponse {
  success: boolean;
  data: Estudiante;
  message?: string;
}

export interface EstudiantesListResponse {
  success: boolean;
  data: Estudiante[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface EstudianteWithSolicitudes extends Estudiante {
  solicitudes: Array<{
    id: string;
    numerosolicitud: string;
    tiposolicitud: {
      nombre: string;
    };
    estado: string;
    fechasolicitud: string;
  }>;
}

export interface EstudianteWithCertificados extends Estudiante {
  certificados: Array<{
    id: string;
    codigocertificado: string;
    fechaemision: string;
    estado: string;
  }>;
}
