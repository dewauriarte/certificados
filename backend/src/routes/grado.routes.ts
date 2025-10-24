import { Router } from 'express';
import { body } from 'express-validator';
import {
  getGrados,
  getGradosActivos,
  getGradosByNivel,
  getGradoById,
  getGradoWithCurriculo,
  createGrado,
  updateGrado,
  deleteGrado,
  toggleActivoGrado,
} from '../controllers/grado.controller';
import { verifyTokenMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();

const createValidation = [
  body('nivel_id')
    .notEmpty()
    .withMessage('El nivel educativo es requerido')
    .isUUID()
    .withMessage('El nivel_id debe ser un UUID válido'),

  body('numero')
    .notEmpty()
    .withMessage('El número de grado es requerido')
    .isInt({ min: 1 })
    .withMessage('El número debe ser mayor a 0'),

  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ max: 50 })
    .withMessage('El nombre no puede exceder 50 caracteres'),

  body('nombrecorto')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 20 })
    .withMessage('El nombre corto no puede exceder 20 caracteres'),

  body('orden')
    .notEmpty()
    .withMessage('El orden es requerido')
    .isInt({ min: 1 })
    .withMessage('El orden debe ser mayor a 0'),

  body('activo')
    .optional()
    .isBoolean()
    .withMessage('El campo activo debe ser booleano'),
];

const updateValidation = [
  body('nivel_id')
    .optional()
    .isUUID()
    .withMessage('El nivel_id debe ser un UUID válido'),

  body('nombre')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('El nombre no puede exceder 50 caracteres'),

  body('nombrecorto')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 20 })
    .withMessage('El nombre corto no puede exceder 20 caracteres'),

  body('orden')
    .optional()
    .isInt({ min: 1 })
    .withMessage('El orden debe ser mayor a 0'),

  body('activo')
    .optional()
    .isBoolean()
    .withMessage('El campo activo debe ser booleano'),
];

router.use(verifyTokenMiddleware);

const rolesGestion = ['ADMIN', 'DIRECCION'];
const rolesConsulta = ['ADMIN', 'DIRECCION', 'MESA_PARTES', 'ENCARGADO_UGEL', 'ENCARGADO_SIAGEC'];

router.get('/activos', requireRole(rolesConsulta), getGradosActivos);
router.get('/nivel/:nivelId', requireRole(rolesConsulta), getGradosByNivel);
router.get('/:id/curriculo', requireRole(rolesConsulta), getGradoWithCurriculo);
router.get('/', requireRole(rolesConsulta), getGrados);
router.get('/:id', requireRole(rolesConsulta), getGradoById);
router.post('/', requireRole(rolesGestion), createValidation, createGrado);
router.put('/:id', requireRole(rolesGestion), updateValidation, updateGrado);
router.delete('/:id', requireRole(['ADMIN']), deleteGrado);
router.patch('/:id/toggle-activo', requireRole(rolesGestion), toggleActivoGrado);

export default router;
