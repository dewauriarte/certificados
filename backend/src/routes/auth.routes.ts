import { Router } from 'express';
import { body } from 'express-validator';
import rateLimit from 'express-rate-limit';
import * as authController from '../controllers/auth.controller';
import { verifyTokenMiddleware } from '../middleware/auth.middleware';

const router = Router();

/**
 * Rate limiter para login - más permisivo en desarrollo
 */
const loginLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minuto
  max: process.env.NODE_ENV === 'production' ? 5 : 100, // 100 intentos en desarrollo, 5 en producción
  message: {
    success: false,
    error: 'Demasiados intentos de login. Por favor intente nuevamente en un momento',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => process.env.NODE_ENV === 'development', // Desactivar en desarrollo
});

/**
 * Validaciones para registro
 */
const registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('El username debe tener entre 3 y 50 caracteres')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('El username solo puede contener letras, números y guiones bajos'),
  
  body('email')
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener al menos 8 caracteres')
    .matches(/[a-z]/)
    .withMessage('La contraseña debe contener al menos una letra minúscula')
    .matches(/[A-Z]/)
    .withMessage('La contraseña debe contener al menos una letra mayúscula')
    .matches(/[0-9]/)
    .withMessage('La contraseña debe contener al menos un número'),
    // Carácter especial removido para desarrollo
  
  body('dni')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ min: 8, max: 8 })
    .withMessage('El DNI debe tener 8 caracteres')
    .isNumeric()
    .withMessage('El DNI debe contener solo números'),
  
  body('nombres')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 150 })
    .withMessage('Los nombres no pueden exceder 150 caracteres'),
  
  body('apellidos')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 150 })
    .withMessage('Los apellidos no pueden exceder 150 caracteres'),
  
  body('telefono')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 20 })
    .withMessage('El teléfono no puede exceder 20 caracteres'),
  
  body('cargo')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('El cargo no puede exceder 100 caracteres'),
];

/**
 * Validaciones para login
 */
const loginValidation = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('El username es requerido'),
  
  body('password')
    .notEmpty()
    .withMessage('La contraseña es requerida'),
];

/**
 * Validaciones para forgot password
 */
const forgotPasswordValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),
];

/**
 * Validaciones para reset password
 */
const resetPasswordValidation = [
  body('token')
    .notEmpty()
    .withMessage('Token es requerido'),
  
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('La contraseña debe tener al menos 8 caracteres')
    .matches(/[a-z]/)
    .withMessage('La contraseña debe contener al menos una letra minúscula')
    .matches(/[A-Z]/)
    .withMessage('La contraseña debe contener al menos una letra mayúscula')
    .matches(/[0-9]/)
    .withMessage('La contraseña debe contener al menos un número')
    .matches(/[!@#$%^&*(),.?":{}|<>]/)
    .withMessage('La contraseña debe contener al menos un carácter especial'),
];

/**
 * Rutas públicas
 */
router.post('/register', registerValidation, authController.register);
router.post('/login', loginLimiter, loginValidation, authController.login);
router.post('/forgot-password', forgotPasswordValidation, authController.forgotPassword);
router.post('/reset-password', resetPasswordValidation, authController.resetPassword);

/**
 * Rutas protegidas (requieren autenticación)
 */
router.post('/logout', verifyTokenMiddleware, authController.logout);
router.post('/refresh', authController.refresh);
router.get('/me', verifyTokenMiddleware, authController.me);

export default router;
