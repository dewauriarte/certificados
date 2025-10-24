import { z } from 'zod';

/**
 * Schema de validación para estudiantes
 */
export const estudianteSchema = z.object({
  dni: z
    .string()
    .min(1, 'El DNI es requerido')
    .regex(/^\d{8}$/, 'El DNI debe tener exactamente 8 dígitos')
    .length(8, 'El DNI debe tener 8 dígitos'),
  
  apellidopaterno: z
    .string()
    .min(1, 'El apellido paterno es requerido')
    .min(2, 'El apellido paterno debe tener al menos 2 caracteres')
    .max(100, 'El apellido paterno no puede exceder 100 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo se permiten letras'),
  
  apellidomaterno: z
    .string()
    .min(1, 'El apellido materno es requerido')
    .min(2, 'El apellido materno debe tener al menos 2 caracteres')
    .max(100, 'El apellido materno no puede exceder 100 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo se permiten letras'),
  
  nombres: z
    .string()
    .min(1, 'Los nombres son requeridos')
    .min(2, 'Los nombres deben tener al menos 2 caracteres')
    .max(150, 'Los nombres no pueden exceder 150 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'Solo se permiten letras'),
  
  fechanacimiento: z
    .string()
    .min(1, 'La fecha de nacimiento es requerida')
    .refine((date) => {
      const fechaNac = new Date(date);
      const anio = fechaNac.getFullYear();
      const anioActual = new Date().getFullYear();
      return anio >= 1900 && anio <= anioActual;
    }, {
      message: 'El año de nacimiento debe estar entre 1900 y el año actual',
    }),
  
  lugarnacimiento: z
    .string()
    .max(150, 'El lugar de nacimiento no puede exceder 150 caracteres')
    .optional()
    .or(z.literal('')),
  
  sexo: z
    .literal('M')
    .or(z.literal('F'))
    .default('M'),
  
  email: z
    .string()
    .email('Email inválido')
    .max(100, 'El email no puede exceder 100 caracteres')
    .optional()
    .or(z.literal('')),
  
  telefono: z
    .string()
    .max(20, 'El teléfono no puede exceder 20 caracteres')
    .regex(/^[0-9+\-\s()]*$/, 'Formato de teléfono inválido')
    .optional()
    .or(z.literal('')),
  
  direccion: z
    .string()
    .max(500, 'La dirección no puede exceder 500 caracteres')
    .optional()
    .or(z.literal('')),
  
  observaciones: z
    .string()
    .max(1000, 'Las observaciones no pueden exceder 1000 caracteres')
    .optional()
    .or(z.literal('')),
});

/**
 * Schema para actualización (todos los campos opcionales excepto validaciones)
 */
export const estudianteUpdateSchema = estudianteSchema.partial({
  dni: true,
  apellidopaterno: true,
  apellidomaterno: true,
  nombres: true,
  fechanacimiento: true,
}).refine(
  (data) => {
    // Si se proporciona fecha de nacimiento, validar año
    if (data.fechanacimiento) {
      const fechaNac = new Date(data.fechanacimiento);
      const anio = fechaNac.getFullYear();
      const anioActual = new Date().getFullYear();
      return anio >= 1900 && anio <= anioActual;
    }
    return true;
  },
  {
    message: 'El año de nacimiento debe estar entre 1900 y el año actual',
    path: ['fechanacimiento'],
  }
);

/**
 * Schema para filtros de búsqueda
 */
export const estudianteFiltersSchema = z.object({
  nombre: z.string().optional(),
  dni: z.string().max(8).optional(),
  estado: z.enum(['ACTIVO', 'INACTIVO', '']).optional(),
  page: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(100).optional(),
});

/**
 * Tipos inferidos de los schemas
 */
export type EstudianteFormData = z.infer<typeof estudianteSchema>;
export type EstudianteUpdateData = z.infer<typeof estudianteUpdateSchema>;
export type EstudianteFiltersData = z.infer<typeof estudianteFiltersSchema>;
