import { Router } from 'express';
import { body } from 'express-validator';
import {
  getInstituciones,
  getInstitucionActiva,
  getInstitucionById,
  createInstitucion,
  updateInstitucion,
  activarInstitucion,
  deleteInstitucion,
  getEstadisticas,
} from '../controllers/configuracionInstitucion.controller';
import { verifyTokenMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();

const createValidation = [
  body('codigomodular')
    .notEmpty()
    .withMessage('El código modular es requerido')
    .isLength({ min: 6, max: 20 })
    .withMessage('El código modular debe tener entre 6 y 20 caracteres')
    .trim(),

  body('nombre')
    .notEmpty()
    .withMessage('El nombre es requerido')
    .isLength({ min: 3, max: 255 })
    .withMessage('El nombre debe tener entre 3 y 255 caracteres')
    .trim(),

  body('ugel')
    .notEmpty()
    .withMessage('La UGEL es requerida')
    .isLength({ max: 100 })
    .withMessage('La UGEL no debe exceder 100 caracteres')
    .trim(),

  body('distrito')
    .notEmpty()
    .withMessage('El distrito es requerido')
    .isLength({ max: 100 })
    .withMessage('El distrito no debe exceder 100 caracteres')
    .trim(),

  body('provincia')
    .optional({ values: 'falsy' })
    .isLength({ max: 100 })
    .withMessage('La provincia no debe exceder 100 caracteres')
    .trim(),

  body('departamento')
    .optional({ values: 'falsy' })
    .isLength({ max: 100 })
    .withMessage('El departamento no debe exceder 100 caracteres')
    .trim(),

  body('direccion')
    .optional({ values: 'falsy' })
    .trim(),

  body('telefono')
    .optional({ values: 'falsy' })
    .isLength({ max: 20 })
    .withMessage('El teléfono no debe exceder 20 caracteres')
    .trim(),

  body('email')
    .optional({ values: 'falsy' })
    .isEmail()
    .withMessage('El email no es válido')
    .isLength({ max: 100 })
    .withMessage('El email no debe exceder 100 caracteres')
    .trim()
    .normalizeEmail(),

  body('nombredirector')
    .optional({ values: 'falsy' })
    .isLength({ max: 255 })
    .withMessage('El nombre del director no debe exceder 255 caracteres')
    .trim(),

  body('cargodirector')
    .optional({ values: 'falsy' })
    .isLength({ max: 100 })
    .withMessage('El cargo del director no debe exceder 100 caracteres')
    .trim(),

  body('textolegal')
    .optional({ values: 'falsy' })
    .trim(),

  body('logo_url')
    .optional({ values: 'falsy' })
    .trim(),

  body('firma_url')
    .optional({ values: 'falsy' })
    .trim(),
];

const updateValidation = [
  body('nombre')
    .optional()
    .isLength({ min: 3, max: 255 })
    .withMessage('El nombre debe tener entre 3 y 255 caracteres')
    .trim(),

  body('ugel')
    .optional()
    .isLength({ max: 100 })
    .withMessage('La UGEL no debe exceder 100 caracteres')
    .trim(),

  body('distrito')
    .optional()
    .isLength({ max: 100 })
    .withMessage('El distrito no debe exceder 100 caracteres')
    .trim(),

  body('provincia')
    .optional({ values: 'falsy' })
    .isLength({ max: 100 })
    .withMessage('La provincia no debe exceder 100 caracteres')
    .trim(),

  body('departamento')
    .optional({ values: 'falsy' })
    .isLength({ max: 100 })
    .withMessage('El departamento no debe exceder 100 caracteres')
    .trim(),

  body('direccion')
    .optional({ values: 'falsy' })
    .trim(),

  body('telefono')
    .optional({ values: 'falsy' })
    .isLength({ max: 20 })
    .withMessage('El teléfono no debe exceder 20 caracteres')
    .trim(),

  body('email')
    .optional({ values: 'falsy' })
    .isEmail()
    .withMessage('El email no es válido')
    .isLength({ max: 100 })
    .withMessage('El email no debe exceder 100 caracteres')
    .trim()
    .normalizeEmail(),

  body('nombredirector')
    .optional({ values: 'falsy' })
    .isLength({ max: 255 })
    .withMessage('El nombre del director no debe exceder 255 caracteres')
    .trim(),

  body('cargodirector')
    .optional({ values: 'falsy' })
    .isLength({ max: 100 })
    .withMessage('El cargo del director no debe exceder 100 caracteres')
    .trim(),

  body('textolegal')
    .optional({ values: 'falsy' })
    .trim(),

  body('logo_url')
    .optional({ values: 'falsy' })
    .trim(),

  body('firma_url')
    .optional({ values: 'falsy' })
    .trim(),
];

router.use(verifyTokenMiddleware);

// Solo ADMIN puede gestionar la configuración de la institución
const rolesAdmin = ['ADMIN'];

router.get('/activa', getInstitucionActiva); // Todos los usuarios autenticados pueden ver la institución activa
router.get('/estadisticas', requireRole(rolesAdmin), getEstadisticas);
router.get('/:id', requireRole(rolesAdmin), getInstitucionById);
router.get('/', requireRole(rolesAdmin), getInstituciones);
router.post('/', requireRole(rolesAdmin), createValidation, createInstitucion);
router.put('/:id', requireRole(rolesAdmin), updateValidation, updateInstitucion);
router.patch('/:id/activar', requireRole(rolesAdmin), activarInstitucion);
router.delete('/:id', requireRole(rolesAdmin), deleteInstitucion);

export default router;
