import { Router } from 'express';
import { body, query } from 'express-validator';
import {
  getCertificados,
  searchCertificados,
  getCertificadoById,
  getCertificadoByCodigoVirtual,
  getCertificadoWithDetails,
  createCertificado,
  updateCertificado,
  anularCertificado,
  generarPdfCertificado,
  descargarPdfCertificado,
  getEstadisticas,
  deleteCertificado,
} from '../controllers/certificado.controller';
import { verifyTokenMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();

/**
 * Validaciones para crear certificado
 */
const createValidation = [
  body('estudiante_id')
    .notEmpty()
    .withMessage('El ID del estudiante es requerido')
    .isUUID()
    .withMessage('El ID del estudiante debe ser un UUID válido'),

  body('fechaemision')
    .notEmpty()
    .withMessage('La fecha de emisión es requerida')
    .isISO8601()
    .withMessage('Formato de fecha inválido'),

  body('horaemision')
    .notEmpty()
    .withMessage('La hora de emisión es requerida')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/)
    .withMessage('Formato de hora inválido (HH:MM o HH:MM:SS)'),

  body('lugaremision')
    .trim()
    .notEmpty()
    .withMessage('El lugar de emisión es requerido')
    .isLength({ max: 100 })
    .withMessage('El lugar de emisión no puede exceder 100 caracteres'),

  body('gradoscompletados')
    .optional()
    .isArray()
    .withMessage('Los grados completados deben ser un array'),

  body('situacionfinal')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 50 })
    .withMessage('La situación final no puede exceder 50 caracteres'),

  body('promediogeneral')
    .optional({ values: 'falsy' })
    .isFloat({ min: 0, max: 20 })
    .withMessage('El promedio general debe estar entre 0 y 20'),

  body('ordenmerito')
    .optional({ values: 'falsy' })
    .isInt({ min: 1 })
    .withMessage('El orden de mérito debe ser un número positivo'),
];

/**
 * Validaciones para actualizar certificado
 */
const updateValidation = [
  body('fechaemision')
    .optional()
    .isISO8601()
    .withMessage('Formato de fecha inválido'),

  body('horaemision')
    .optional()
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/)
    .withMessage('Formato de hora inválido (HH:MM o HH:MM:SS)'),

  body('lugaremision')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('El lugar de emisión no puede exceder 100 caracteres'),

  body('gradoscompletados')
    .optional()
    .isArray()
    .withMessage('Los grados completados deben ser un array'),

  body('situacionfinal')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 50 })
    .withMessage('La situación final no puede exceder 50 caracteres'),

  body('promediogeneral')
    .optional({ values: 'falsy' })
    .isFloat({ min: 0, max: 20 })
    .withMessage('El promedio general debe estar entre 0 y 20'),

  body('ordenmerito')
    .optional({ values: 'falsy' })
    .isInt({ min: 1 })
    .withMessage('El orden de mérito debe ser un número positivo'),
];

/**
 * Validaciones de query para listado
 */
const listValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('La página debe ser un número mayor a 0'),

  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('El límite debe estar entre 1 y 100'),

  query('estado')
    .optional()
    .isIn(['EMITIDO', 'ANULADO', 'RECTIFICADO'])
    .withMessage('Estado inválido'),

  query('dni')
    .optional()
    .isLength({ min: 8, max: 8 })
    .withMessage('El DNI debe tener 8 caracteres'),
];

// ============================================
// RUTAS PÚBLICAS (sin autenticación)
// ============================================

/**
 * GET /api/certificados/codigo/:codigoVirtual
 * Obtener certificado por código virtual (público para verificación)
 */
router.get('/codigo/:codigoVirtual', getCertificadoByCodigoVirtual);

// ============================================
// RUTAS PROTEGIDAS (requieren autenticación)
// ============================================

// Aplicar middleware de autenticación a todas las rutas siguientes
router.use(verifyTokenMiddleware);

/**
 * GET /api/certificados/estadisticas
 * Obtener estadísticas de certificados
 */
router.get('/estadisticas', getEstadisticas);

/**
 * GET /api/certificados/search
 * Buscar certificados por texto
 */
router.get('/search', searchCertificados);

/**
 * GET /api/certificados
 * Listar certificados con filtros
 */
router.get('/', listValidation, getCertificados);

/**
 * GET /api/certificados/:id/detalles
 * Obtener certificado con detalles completos
 */
router.get('/:id/detalles', getCertificadoWithDetails);

/**
 * GET /api/certificados/:id
 * Obtener certificado por ID
 */
router.get('/:id', getCertificadoById);

/**
 * POST /api/certificados
 * Crear nuevo certificado
 * Requiere rol de ADMIN o SECRETARIO
 */
router.post(
  '/',
  requireRole(['ADMIN', 'SECRETARIO']),
  createValidation,
  createCertificado
);

/**
 * PUT /api/certificados/:id
 * Actualizar certificado
 * Requiere rol de ADMIN o SECRETARIO
 */
router.put(
  '/:id',
  requireRole(['ADMIN', 'SECRETARIO']),
  updateValidation,
  updateCertificado
);

/**
 * PATCH /api/certificados/:id/anular
 * Anular un certificado
 * Requiere rol de ADMIN o DIRECTOR
 */
router.patch(
  '/:id/anular',
  requireRole(['ADMIN', 'DIRECTOR']),
  anularCertificado
);

/**
 * POST /api/certificados/:id/generar-pdf
 * Generar PDF del certificado
 * Requiere rol de ADMIN o SECRETARIO
 */
router.post(
  '/:id/generar-pdf',
  requireRole(['ADMIN', 'SECRETARIO']),
  generarPdfCertificado
);

/**
 * GET /api/certificados/:id/pdf
 * Descargar PDF del certificado
 */
router.get('/:id/pdf', descargarPdfCertificado);

/**
 * DELETE /api/certificados/:id
 * Eliminar certificado
 * Requiere rol de ADMIN
 */
router.delete(
  '/:id',
  requireRole(['ADMIN']),
  deleteCertificado
);

export default router;

