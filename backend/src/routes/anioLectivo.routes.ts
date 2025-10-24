import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAniosLectivos,
  getAnioLectivoActivo,
  getAnioLectivoById,
  createAnioLectivo,
  updateAnioLectivo,
  deleteAnioLectivo,
  activarAnioLectivo,
  desactivarAnioLectivo,
} from '../controllers/anioLectivo.controller';
import { verifyTokenMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();

const createValidation = [
  body('anio')
    .notEmpty()
    .withMessage('El año es requerido')
    .isInt({ min: 1985, max: 2013 })
    .withMessage('El año debe estar entre 1985 y 2013'),

  body('fechainicio')
    .notEmpty()
    .withMessage('La fecha de inicio es requerida')
    .isISO8601()
    .withMessage('Formato de fecha inválido'),

  body('fechafin')
    .notEmpty()
    .withMessage('La fecha de fin es requerida')
    .isISO8601()
    .withMessage('Formato de fecha inválido'),

  body('observaciones')
    .optional({ values: 'falsy' })
    .trim(),

  body('activo')
    .optional()
    .isBoolean()
    .withMessage('El campo activo debe ser booleano'),
];

const updateValidation = [
  body('fechainicio')
    .optional()
    .isISO8601()
    .withMessage('Formato de fecha inválido'),

  body('fechafin')
    .optional()
    .isISO8601()
    .withMessage('Formato de fecha inválido'),

  body('observaciones')
    .optional({ values: 'falsy' })
    .trim(),
];

router.use(verifyTokenMiddleware);

const rolesGestion = ['ADMIN', 'DIRECCION'];
const rolesConsulta = ['ADMIN', 'DIRECCION', 'MESA_PARTES', 'ENCARGADO_UGEL', 'ENCARGADO_SIAGEC'];

router.get('/activo', requireRole(rolesConsulta), getAnioLectivoActivo);
router.get('/', requireRole(rolesConsulta), getAniosLectivos);
router.get('/:id', requireRole(rolesConsulta), getAnioLectivoById);
router.post('/', requireRole(rolesGestion), createValidation, createAnioLectivo);
router.put('/:id', requireRole(rolesGestion), updateValidation, updateAnioLectivo);
router.delete('/:id', requireRole(['ADMIN']), deleteAnioLectivo);
router.patch('/:id/activar', requireRole(rolesGestion), activarAnioLectivo);
router.patch('/:id/desactivar', requireRole(rolesGestion), desactivarAnioLectivo);

export default router;
