import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { verifyToken, JwtPayload } from '../config/jwt';

const prisma = new PrismaClient();

// Extender el tipo Request para incluir usuario
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        userId: number;
        email: string;
        role?: string;
        username?: string;
        nombres?: string | null;
        apellidos?: string | null;
        institucionId?: string;
        roles?: string[];
        permissions?: string[];
      };
    }
  }
}

/**
 * Middleware para verificar el token JWT
 */
export const verifyTokenMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Obtener token del header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ 
        error: 'No autorizado',
        message: 'Token no proporcionado' 
      });
      return;
    }

    const token = authHeader.substring(7); // Remover "Bearer "

    // Verificar token
    let decoded: JwtPayload;
    try {
      decoded = verifyToken(token);
    } catch (error) {
      res.status(401).json({ 
        error: 'No autorizado',
        message: error instanceof Error ? error.message : 'Token inválido' 
      });
      return;
    }

    // Verificar sesión en BD
    const sesion = await prisma.sesion.findUnique({
      where: { token },
      include: {
        usuario: {
          select: {
            id: true,
            username: true,
            email: true,
            nombres: true,
            apellidos: true,
            activo: true,
            bloqueado: true,
          },
        },
      },
    });

    if (!sesion || !sesion.activa) {
      res.status(401).json({ 
        error: 'No autorizado',
        message: 'Sesión inválida o expirada' 
      });
      return;
    }

    // Verificar que el usuario esté activo y no bloqueado
    if (!sesion.usuario.activo || sesion.usuario.bloqueado) {
      res.status(403).json({
        error: 'Acceso denegado',
        message: 'Usuario inactivo o bloqueado'
      });
      return;
    }

    // Verificar expiración
    if (new Date() > sesion.fechaexpiracion) {
      await prisma.sesion.update({
        where: { token },
        data: { activa: false, fechacierre: new Date() },
      });

      res.status(401).json({
        error: 'No autorizado',
        message: 'Sesión expirada'
      });
      return;
    }

    // Obtener institución del usuario (la primera activa)
    const institucionUsuario = await prisma.institucionusuario.findFirst({
      where: {
        usuario_id: sesion.usuario.id,
        activo: true,
      },
      select: {
        institucion_id: true,
      },
    });

    // Agregar información del usuario al request
    req.user = {
      id: sesion.usuario.id,
      userId: decoded.userId,
      email: sesion.usuario.email,
      role: decoded.role,
      username: sesion.usuario.username,
      nombres: sesion.usuario.nombres,
      apellidos: sesion.usuario.apellidos,
      institucionId: institucionUsuario?.institucion_id,
    };

    next();
  } catch (error) {
    console.error('Error en verifyToken middleware:', error);
    res.status(500).json({ 
      error: 'Error del servidor',
      message: 'Error al verificar token' 
    });
  }
};

/**
 * Middleware para requerir roles específicos
 * @param allowedRoles - Array de códigos de roles permitidos
 */
export const requireRole = (allowedRoles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ 
          error: 'No autorizado',
          message: 'Usuario no autenticado' 
        });
        return;
      }

      // Obtener roles del usuario
      const userRoles = await prisma.usuariorol.findMany({
        where: {
          usuario_id: req.user.id,
          activo: true,
        },
        include: {
          rol: {
            select: {
              codigo: true,
              nombre: true,
            },
          },
        },
      });

      const userRoleCodes = userRoles.map((ur) => ur.rol.codigo);

      // Verificar si el usuario tiene alguno de los roles permitidos
      const hasRole = userRoleCodes.some((roleCode) => allowedRoles.includes(roleCode));

      if (!hasRole) {
        res.status(403).json({ 
          error: 'Acceso denegado',
          message: `Se requiere uno de los siguientes roles: ${allowedRoles.join(', ')}` 
        });
        return;
      }

      // Agregar roles al request
      req.user.roles = userRoleCodes;

      next();
    } catch (error) {
      console.error('Error en requireRole middleware:', error);
      res.status(500).json({ 
        error: 'Error del servidor',
        message: 'Error al verificar roles' 
      });
    }
  };
};

/**
 * Middleware para requerir permisos específicos
 * @param requiredPermissions - Array de códigos de permisos requeridos
 */
export const requirePermission = (requiredPermissions: string[]) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ 
          error: 'No autorizado',
          message: 'Usuario no autenticado' 
        });
        return;
      }

      // Obtener roles del usuario
      const userRoles = await prisma.usuariorol.findMany({
        where: {
          usuario_id: req.user.id,
          activo: true,
        },
        select: {
          rol_id: true,
        },
      });

      const roleIds = userRoles.map((ur) => ur.rol_id);

      // Obtener permisos de los roles
      const rolePermissions = await prisma.rolpermiso.findMany({
        where: {
          rol_id: {
            in: roleIds,
          },
        },
        include: {
          permiso: {
            select: {
              codigo: true,
              nombre: true,
            },
          },
        },
      });

      const userPermissions = rolePermissions.map((rp) => rp.permiso.codigo);

      // Verificar si el usuario tiene todos los permisos requeridos
      const hasAllPermissions = requiredPermissions.every((permission) =>
        userPermissions.includes(permission)
      );

      if (!hasAllPermissions) {
        res.status(403).json({ 
          error: 'Acceso denegado',
          message: `Se requieren los siguientes permisos: ${requiredPermissions.join(', ')}` 
        });
        return;
      }

      // Agregar permisos al request
      req.user.permissions = userPermissions;

      next();
    } catch (error) {
      console.error('Error en requirePermission middleware:', error);
      res.status(500).json({ 
        error: 'Error del servidor',
        message: 'Error al verificar permisos' 
      });
    }
  };
};

/**
 * Middleware opcional - no falla si no hay token
 * Útil para rutas que funcionan con o sin autenticación
 */
export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next();
    }

    const token = authHeader.substring(7);

    try {
      const decoded = verifyToken(token);

      const sesion = await prisma.sesion.findUnique({
        where: { token },
        include: {
          usuario: {
            select: {
              id: true,
              username: true,
              email: true,
              nombres: true,
              apellidos: true,
              activo: true,
            },
          },
        },
      });

      if (sesion && sesion.activa && sesion.usuario.activo) {
        req.user = {
          id: sesion.usuario.id,
          userId: decoded.userId,
          email: sesion.usuario.email,
          role: decoded.role,
          username: sesion.usuario.username,
          nombres: sesion.usuario.nombres,
          apellidos: sesion.usuario.apellidos,
        };
      }
    } catch (error) {
      // Ignorar errores en modo opcional
    }

    next();
  } catch (error) {
    next();
  }
};
