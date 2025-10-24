import { Router } from 'express';
import { body } from 'express-validator';
import {
  getCurriculoByGradoAndAnio,
  getCurriculoByGrado,
  getCurriculoByArea,
  getCurriculoByAnioLectivo,
  asignarAreas,
  eliminarAsignacion,
  actualizarOrdenes,
  reemplazarCurriculo,
  copiarCurriculo,
} from '../controllers/curriculoGrado.controller';
import { verifyTokenMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();

const asignarAreasValidation = [
  body('grado_id')
    .notEmpty()
    .withMessage('El grado_id es requerido')
    .isUUID()
    .withMessage('El grado_id debe ser un UUID válido'),

  body('aniolectivo_id')
    .notEmpty()
    .withMessage('El aniolectivo_id es requerido')
    .isUUID()
    .withMessage('El aniolectivo_id debe ser un UUID válido'),

  body('areas')
    .isArray({ min: 1 })
    .withMessage('Debe proporcionar al menos un área'),

  body('areas.*.area_id')
    .notEmpty()
    .withMessage('El area_id es requerido')
    .isUUID()
    .withMessage('El area_id debe ser un UUID válido'),

  body('areas.*.orden')
    .notEmpty()
    .withMessage('El orden es requerido')
    .isInt({ min: 1 })
    .withMessage('El orden debe ser mayor a 0'),
];

const actualizarOrdenesValidation = [
  body('grado_id')
    .notEmpty()
    .withMessage('El grado_id es requerido')
    .isUUID()
    .withMessage('El grado_id debe ser un UUID válido'),

  body('aniolectivo_id')
    .notEmpty()
    .withMessage('El aniolectivo_id es requerido')
    .isUUID()
    .withMessage('El aniolectivo_id debe ser un UUID válido'),

  body('ordenes')
    .isArray({ min: 1 })
    .withMessage('Debe proporcionar al menos un orden'),

  body('ordenes.*.curriculo_id')
    .notEmpty()
    .withMessage('El curriculo_id es requerido')
    .isUUID()
    .withMessage('El curriculo_id debe ser un UUID válido'),

  body('ordenes.*.orden')
    .notEmpty()
    .withMessage('El orden es requerido')
    .isInt({ min: 1 })
    .withMessage('El orden debe ser mayor a 0'),
];

const copiarCurriculoValidation = [
  body('anioOrigenId')
    .notEmpty()
    .withMessage('El anioOrigenId es requerido')
    .isUUID()
    .withMessage('El anioOrigenId debe ser un UUID válido'),

  body('anioDestinoId')
    .notEmpty()
    .withMessage('El anioDestinoId es requerido')
    .isUUID()
    .withMessage('El anioDestinoId debe ser un UUID válido'),
];

router.use(verifyTokenMiddleware);

const rolesGestion = ['ADMIN', 'DIRECCION'];
const rolesConsulta = ['ADMIN', 'DIRECCION', 'MESA_PARTES', 'ENCARGADO_UGEL', 'ENCARGADO_SIAGEC'];

router.get('/grado/:gradoId', requireRole(rolesConsulta), getCurriculoByGrado);
router.get('/area/:areaId', requireRole(rolesConsulta), getCurriculoByArea);
router.get('/anio/:anioLectivoId', requireRole(rolesConsulta), getCurriculoByAnioLectivo);
router.get('/:gradoId/:anioId', requireRole(rolesConsulta), getCurriculoByGradoAndAnio);
router.post('/asignar', requireRole(rolesGestion), asignarAreasValidation, asignarAreas);
router.post('/copiar', requireRole(rolesGestion), copiarCurriculoValidation, copiarCurriculo);
router.put('/ordenes', requireRole(rolesGestion), actualizarOrdenesValidation, actualizarOrdenes);
router.put('/reemplazar', requireRole(rolesGestion), asignarAreasValidation, reemplazarCurriculo);
router.delete('/:id', requireRole(rolesGestion), eliminarAsignacion);

export default router;
