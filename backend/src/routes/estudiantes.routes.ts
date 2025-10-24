import { Router } from 'express';
import { body, query } from 'express-validator';
import {
  getEstudiantes,
  getEstudianteById,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante,
  searchEstudiantes,
  changeEstadoEstudiante,
  getEstudianteWithMatriculas,
  getEstudianteWithCertificados,
} from '../controllers/estudiantes.controller';
import { verifyTokenMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();

/**
 * Validaciones para crear estudiante
 */
const createValidation = [
  body('dni')
    .trim()
    .isLength({ min: 8, max: 8 })
    .withMessage('El DNI debe tener 8 caracteres')
    .isNumeric()
    .withMessage('El DNI debe contener solo números'),

  body('apellidopaterno')
    .trim()
    .notEmpty()
    .withMessage('El apellido paterno es requerido')
    .isLength({ max: 100 })
    .withMessage('El apellido paterno no puede exceder 100 caracteres'),

  body('apellidomaterno')
    .trim()
    .notEmpty()
    .withMessage('El apellido materno es requerido')
    .isLength({ max: 100 })
    .withMessage('El apellido materno no puede exceder 100 caracteres'),

  body('nombres')
    .trim()
    .notEmpty()
    .withMessage('Los nombres son requeridos')
    .isLength({ max: 150 })
    .withMessage('Los nombres no pueden exceder 150 caracteres'),

  body('fechanacimiento')
    .notEmpty()
    .withMessage('La fecha de nacimiento es requerida')
    .isISO8601()
    .withMessage('Formato de fecha inválido')
    .custom((value) => {
      const fecha = new Date(value);
      const anio = fecha.getFullYear();
      const anioActual = new Date().getFullYear();
      if (anio < 1900 || anio > anioActual) {
        throw new Error('El año de nacimiento debe estar entre 1900 y el año actual');
      }
      return true;
    }),

  body('lugarnacimiento')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 150 })
    .withMessage('El lugar de nacimiento no puede exceder 150 caracteres'),

  body('sexo')
    .optional()
    .isIn(['M', 'F'])
    .withMessage('El sexo debe ser M (Masculino) o F (Femenino)'),

  body('email')
    .optional({ values: 'falsy' })
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),

  body('telefono')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 20 })
    .withMessage('El teléfono no puede exceder 20 caracteres'),

  body('direccion')
    .optional({ values: 'falsy' })
    .trim(),

  body('observaciones')
    .optional({ values: 'falsy' })
    .trim(),
];

/**
 * Validaciones para actualizar estudiante
 */
const updateValidation = [
  body('apellidopaterno')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('El apellido paterno no puede exceder 100 caracteres'),

  body('apellidomaterno')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('El apellido materno no puede exceder 100 caracteres'),

  body('nombres')
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage('Los nombres no pueden exceder 150 caracteres'),

  body('fechanacimiento')
    .optional()
    .isISO8601()
    .withMessage('Formato de fecha inválido'),

  body('lugarnacimiento')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 150 })
    .withMessage('El lugar de nacimiento no puede exceder 150 caracteres'),

  body('sexo')
    .optional()
    .isIn(['M', 'F'])
    .withMessage('El sexo debe ser M (Masculino) o F (Femenino)'),

  body('email')
    .optional({ values: 'falsy' })
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),

  body('telefono')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 20 })
    .withMessage('El teléfono no puede exceder 20 caracteres'),

  body('direccion')
    .optional({ values: 'falsy' })
    .trim(),

  body('observaciones')
    .optional({ values: 'falsy' })
    .trim(),

  body('estado')
    .optional()
    .isIn(['ACTIVO', 'INACTIVO'])
    .withMessage('Estado inválido'),
];

/**
 * Validaciones para búsqueda
 */
const searchValidation = [
  query('nombre')
    .optional()
    .trim(),

  query('dni')
    .optional()
    .trim()
    .isNumeric()
    .withMessage('El DNI debe ser numérico'),

  query('estado')
    .optional()
    .isIn(['ACTIVO', 'INACTIVO'])
    .withMessage('Estado inválido'),

  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('La página debe ser un número mayor a 0'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('El límite debe estar entre 1 y 100'),
];

// ============================================
// RUTAS
// ============================================

// Aplicar autenticación a todas las rutas
router.use(verifyTokenMiddleware);

// Roles que pueden gestionar estudiantes
const rolesGestion = ['ADMIN', 'MESA_PARTES', 'DIRECCION'];
const rolesConsulta = ['ADMIN', 'MESA_PARTES', 'DIRECCION', 'ENCARGADO_UGEL', 'ENCARGADO_SIAGEC'];

// Búsqueda (roles de consulta)
router.get('/search', requireRole(rolesConsulta), searchValidation, searchEstudiantes);

// CRUD
router.get('/', requireRole(rolesConsulta), searchValidation, getEstudiantes);
router.get('/:id', requireRole(rolesConsulta), getEstudianteById);
router.post('/', requireRole(rolesGestion), createValidation, createEstudiante);
router.put('/:id', requireRole(rolesGestion), updateValidation, updateEstudiante);
router.delete('/:id', requireRole(['ADMIN']), deleteEstudiante);

// Cambiar estado (solo admin y mesa de partes)
router.patch('/:id/estado', requireRole(['ADMIN', 'MESA_PARTES']), changeEstadoEstudiante);

// Relaciones (roles de consulta)
router.get('/:id/matriculas', requireRole(rolesConsulta), getEstudianteWithMatriculas);
router.get('/:id/certificados', requireRole(rolesConsulta), getEstudianteWithCertificados);

export default router;
