/**
 * Tipos para el módulo de Configuración de Institución
 */

export interface ConfiguracionInstitucion {
  id: string;
  codigomodular: string;
  nombre: string;
  ugel: string;
  distrito: string;
  provincia?: string | null;
  departamento?: string | null;
  direccion?: string | null;
  telefono?: string | null;
  email?: string | null;
  logo_url?: string | null;
  nombredirector?: string | null;
  cargodirector?: string | null;
  firma_url?: string | null;
  textolegal?: string | null;
  activo: boolean;
  fechaactualizacion?: string;
}

export interface ConfiguracionInstitucionForm {
  codigomodular: string;
  nombre: string;
  ugel: string;
  distrito: string;
  provincia?: string;
  departamento?: string;
  direccion?: string;
  telefono?: string;
  email?: string;
  logo_url?: string;
  nombredirector?: string;
  cargodirector?: string;
  firma_url?: string;
  textolegal?: string;
}

export interface ConfiguracionInstitucionResponse {
  success: boolean;
  data: ConfiguracionInstitucion;
  message?: string;
}

export interface ConfiguracionInstitucionListResponse {
  success: boolean;
  data: ConfiguracionInstitucion[];
}

export interface ConfiguracionInstitucionEstadisticas {
  total: number;
  activas: number;
  inactivas: number;
}
