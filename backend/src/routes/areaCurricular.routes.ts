import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAreasCurriculares,
  getAreasCurricularesActivas,
  getCompetenciasTransversales,
  getAreasNoTransversales,
  getAreaCurricularById,
  getAreaCurricularWithCurriculo,
  createAreaCurricular,
  updateAreaCurricular,
  deleteAreaCurricular,
  marcarTransversal,
  toggleActivoAreaCurricular,
} from '../controllers/areaCurricular.controller';
import { verifyTokenMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();

const createValidation = [
  body('codigo')
    .trim()
    .notEmpty()
    .withMessage('El código es requerido')
    .isLength({ max: 20 })
    .withMessage('El código no puede exceder 20 caracteres')
    .matches(/^[A-Za-z0-9_-]+$/)
    .withMessage('El código solo puede contener letras, números, guiones y guiones bajos'),

  body('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 3, max: 150 })
    .withMessage('El nombre debe tener entre 3 y 150 caracteres'),

  body('orden')
    .notEmpty()
    .withMessage('El orden es requerido')
    .isInt({ min: 1 })
    .withMessage('El orden debe ser mayor a 0'),

  body('escompetenciatransversal')
    .optional()
    .isBoolean()
    .withMessage('El campo escompetenciatransversal debe ser booleano'),

  body('activo')
    .optional()
    .isBoolean()
    .withMessage('El campo activo debe ser booleano'),
];

const updateValidation = [
  body('codigo')
    .optional()
    .trim()
    .isLength({ max: 20 })
    .withMessage('El código no puede exceder 20 caracteres')
    .matches(/^[A-Za-z0-9_-]+$/)
    .withMessage('El código solo puede contener letras, números, guiones y guiones bajos'),

  body('nombre')
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 })
    .withMessage('El nombre debe tener entre 3 y 150 caracteres'),

  body('orden')
    .optional()
    .isInt({ min: 1 })
    .withMessage('El orden debe ser mayor a 0'),

  body('escompetenciatransversal')
    .optional()
    .isBoolean()
    .withMessage('El campo escompetenciatransversal debe ser booleano'),

  body('activo')
    .optional()
    .isBoolean()
    .withMessage('El campo activo debe ser booleano'),
];

const marcarTransversalValidation = [
  body('esTransversal')
    .notEmpty()
    .withMessage('El campo esTransversal es requerido')
    .isBoolean()
    .withMessage('El campo esTransversal debe ser booleano'),
];

router.use(verifyTokenMiddleware);

const rolesGestion = ['ADMIN', 'DIRECCION'];
const rolesConsulta = ['ADMIN', 'DIRECCION', 'MESA_PARTES', 'ENCARGADO_UGEL', 'ENCARGADO_SIAGEC'];

router.get('/activas', requireRole(rolesConsulta), getAreasCurricularesActivas);
router.get('/transversales', requireRole(rolesConsulta), getCompetenciasTransversales);
router.get('/no-transversales', requireRole(rolesConsulta), getAreasNoTransversales);
router.get('/:id/curriculo', requireRole(rolesConsulta), getAreaCurricularWithCurriculo);
router.get('/', requireRole(rolesConsulta), getAreasCurriculares);
router.get('/:id', requireRole(rolesConsulta), getAreaCurricularById);
router.post('/', requireRole(rolesGestion), createValidation, createAreaCurricular);
router.put('/:id', requireRole(rolesGestion), updateValidation, updateAreaCurricular);
router.delete('/:id', requireRole(['ADMIN']), deleteAreaCurricular);
router.patch('/:id/transversal', requireRole(rolesGestion), marcarTransversalValidation, marcarTransversal);
router.patch('/:id/toggle-activo', requireRole(rolesGestion), toggleActivoAreaCurricular);

export default router;
