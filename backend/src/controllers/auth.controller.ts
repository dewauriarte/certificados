import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { validationResult } from 'express-validator';

const authService = new AuthService();

/**
 * POST /api/auth/register
 * Registra un nuevo usuario
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validar errores
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ 
        success: false,
        errors: errors.array(),
        message: 'Errores de validación'
      });
      return;
    }

    const { username, email, password, dni, nombres, apellidos, telefono, cargo } = req.body;

    // Convertir strings vacíos a null para campos opcionales
    const user = await authService.register({
      username,
      email,
      password,
      dni: dni && dni.trim() !== '' ? dni : null,
      nombres: nombres && nombres.trim() !== '' ? nombres : null,
      apellidos: apellidos && apellidos.trim() !== '' ? apellidos : null,
      telefono: telefono && telefono.trim() !== '' ? telefono : null,
      cargo: cargo && cargo.trim() !== '' ? cargo : null,
    });

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: user,
    });
  } catch (error) {
    console.error('Error en register:', error);
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al registrar usuario',
    });
  }
};

/**
 * POST /api/auth/login
 * Autentica un usuario
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validar errores
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { username, password } = req.body;
    const ip = req.ip || req.socket.remoteAddress;
    const useragent = req.headers['user-agent'];

    const result = await authService.login({
      username,
      password,
      ip,
      useragent,
    });

    res.status(200).json({
      success: true,
      message: 'Login exitoso',
      data: result,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Error al iniciar sesión';
    res.status(401).json({
      success: false,
      error: errorMessage,
    });
    return;
  }
};

/**
 * POST /api/auth/logout
 * Cierra sesión del usuario
 */
export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({
        success: false,
        error: 'Token no proporcionado',
      });
      return;
    }

    const token = authHeader.substring(7);

    await authService.logout(token);

    res.status(200).json({
      success: true,
      message: 'Logout exitoso',
    });
  } catch (error) {
    console.error('Error en logout:', error);
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al cerrar sesión',
    });
  }
};

/**
 * POST /api/auth/refresh
 * Renueva el token de acceso
 */
export const refresh = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = req.body;

    if (!token) {
      res.status(400).json({
        success: false,
        error: 'Token no proporcionado',
      });
      return;
    }

    const result = await authService.refreshToken(token);

    res.status(200).json({
      success: true,
      message: 'Token renovado exitosamente',
      data: result,
    });
  } catch (error) {
    console.error('Error en refresh:', error);
    res.status(401).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al renovar token',
    });
  }
};

/**
 * POST /api/auth/forgot-password
 * Solicita recuperación de contraseña
 */
export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validar errores
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { email } = req.body;

    const message = await authService.forgotPassword(email);

    res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    console.error('Error en forgotPassword:', error);
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al procesar solicitud',
    });
  }
};

/**
 * POST /api/auth/reset-password
 * Resetea la contraseña usando el token
 */
export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validar errores
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { token, newPassword } = req.body;

    await authService.resetPassword(token, newPassword);

    res.status(200).json({
      success: true,
      message: 'Contraseña actualizada exitosamente',
    });
  } catch (error) {
    console.error('Error en resetPassword:', error);
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : 'Error al resetear contraseña',
    });
  }
};

/**
 * GET /api/auth/me
 * Obtiene información del usuario actual
 */
export const me = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'No autenticado',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: {
        id: req.user.id,
        username: req.user.username,
        email: req.user.email,
        nombres: req.user.nombres,
        apellidos: req.user.apellidos,
        roles: req.user.roles,
        permissions: req.user.permissions,
      },
    });
  } catch (error) {
    console.error('Error en me:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener información del usuario',
    });
  }
};
