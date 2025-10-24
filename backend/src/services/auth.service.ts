import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { generateToken, generateRefreshToken, verifyToken, JwtPayload } from '../config/jwt';

const prisma = new PrismaClient();

interface RegisterData {
  username: string;
  email: string;
  password: string;
  dni?: string;
  nombres?: string;
  apellidos?: string;
  telefono?: string;
  cargo?: string;
}

interface LoginData {
  username: string;
  password: string;
  ip?: string;
  useragent?: string;
}

interface LoginResponse {
  user: {
    id: string;
    username: string;
    email: string;
    nombres?: string | null;
    apellidos?: string | null;
  };
  token: string;
  refreshToken: string;
}

export class AuthService {
  /**
   * Registra un nuevo usuario
   */
  async register(data: RegisterData) {
    // Verificar si el usuario ya existe
    const existingUser = await prisma.usuario.findFirst({
      where: {
        OR: [
          { username: data.username },
          { email: data.email },
          ...(data.dni ? [{ dni: data.dni }] : []),
        ],
      },
    });

    if (existingUser) {
      throw new Error('Usuario, email o DNI ya registrado');
    }

    // Hash del password
    const passwordhash = await bcrypt.hash(data.password, 10);

    // Crear usuario
    const user = await prisma.usuario.create({
      data: {
        username: data.username,
        email: data.email,
        passwordhash,
        dni: data.dni,
        nombres: data.nombres,
        apellidos: data.apellidos,
        telefono: data.telefono,
        cargo: data.cargo,
        activo: true,
        cambiarpassword: true,
        intentosfallidos: 0,
        bloqueado: false,
      },
      select: {
        id: true,
        username: true,
        email: true,
        nombres: true,
        apellidos: true,
        dni: true,
        telefono: true,
        cargo: true,
      },
    });

    return user;
  }

  /**
   * Login de usuario
   */
  async login(data: LoginData): Promise<LoginResponse> {
    // Buscar usuario por username o email
    const user = await prisma.usuario.findFirst({
      where: {
        OR: [
          { username: data.username },
          { email: data.username }, // Permitir login con email
        ],
      },
    });

    if (!user) {
      throw new Error('Credenciales inválidas');
    }

    // Verificar si está bloqueado
    if (user.bloqueado) {
      throw new Error('Usuario bloqueado. Contacte al administrador');
    }

    // Verificar password
    const isValidPassword = await bcrypt.compare(data.password, user.passwordhash);

    if (!isValidPassword) {
      // Incrementar intentos fallidos
      const intentos = (user.intentosfallidos || 0) + 1;
      const bloqueado = intentos >= 5;

      await prisma.usuario.update({
        where: { id: user.id },
        data: {
          intentosfallidos: intentos,
          bloqueado,
          fechabloqueo: bloqueado ? new Date() : undefined,
        },
      });

      throw new Error('Credenciales inválidas');
    }

    // Resetear intentos fallidos
    await prisma.usuario.update({
      where: { id: user.id },
      data: {
        intentosfallidos: 0,
        ultimoacceso: new Date(),
      },
    });

    // Generar tokens
    const payload: JwtPayload = {
      userId: parseInt(user.id) || 0,
      email: user.email,
      role: 'user', // TODO: obtener rol real del usuario
    };

    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Calcular fecha de expiración (24 horas)
    const fechaExpiracion = new Date();
    fechaExpiracion.setHours(fechaExpiracion.getHours() + 24);

    // Guardar sesión en BD
    await prisma.sesion.create({
      data: {
        usuario_id: user.id,
        token: token,
        ip: data.ip,
        useragent: data.useragent,
        fechaexpiracion: fechaExpiracion,
        activa: true,
      },
    });

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        nombres: user.nombres,
        apellidos: user.apellidos,
      },
      token,
      refreshToken,
    };
  }

  /**
   * Logout de usuario
   */
  async logout(token: string): Promise<void> {
    // Buscar sesión por token
    const sesion = await prisma.sesion.findUnique({
      where: { token },
    });

    if (!sesion) {
      throw new Error('Sesión no encontrada');
    }

    // Cerrar sesión
    await prisma.sesion.update({
      where: { token },
      data: {
        activa: false,
        fechacierre: new Date(),
      },
    });
  }

  /**
   * Refresh token
   */
  async refreshToken(oldToken: string): Promise<{ token: string; refreshToken: string }> {
    try {
      // Verificar el token actual
      const decoded = verifyToken(oldToken);

      // Buscar sesión
      const sesion = await prisma.sesion.findUnique({
        where: { token: oldToken },
        include: { usuario: true },
      });

      if (!sesion || !sesion.activa) {
        throw new Error('Sesión inválida o expirada');
      }

      // Generar nuevos tokens
      const payload: JwtPayload = {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role,
      };

      const newToken = generateToken(payload);
      const newRefreshToken = generateRefreshToken(payload);

      // Actualizar sesión
      const fechaExpiracion = new Date();
      fechaExpiracion.setHours(fechaExpiracion.getHours() + 24);

      await prisma.sesion.update({
        where: { token: oldToken },
        data: {
          token: newToken,
          fechaexpiracion: fechaExpiracion,
        },
      });

      return {
        token: newToken,
        refreshToken: newRefreshToken,
      };
    } catch (error) {
      throw new Error('Token inválido o expirado');
    }
  }

  /**
   * Forgot password - genera un token de recuperación
   */
  async forgotPassword(email: string): Promise<string> {
    // Buscar usuario por email
    const user = await prisma.usuario.findUnique({
      where: { email },
    });

    if (!user) {
      // Por seguridad, no revelar si el email existe
      return 'Si el email existe, recibirá instrucciones para recuperar su contraseña';
    }

    // Generar token de recuperación (válido por 1 hora)
    const resetToken = generateToken({
      userId: parseInt(user.id) || 0,
      email: user.email,
      role: 'password-reset',
    });

    // TODO: Enviar email con el token de recuperación
    // TODO: Guardar el token en una tabla de recuperación de passwords

    return resetToken;
  }

  /**
   * Reset password - cambia la contraseña usando el token
   */
  async resetPassword(token: string, newPassword: string): Promise<void> {
    try {
      // Verificar token
      const decoded = verifyToken(token);

      if (decoded.role !== 'password-reset') {
        throw new Error('Token inválido');
      }

      // Hash del nuevo password
      const passwordhash = await bcrypt.hash(newPassword, 10);

      // Actualizar password
      await prisma.usuario.update({
        where: { id: decoded.userId.toString() },
        data: {
          passwordhash,
          cambiarpassword: false,
          intentosfallidos: 0,
          bloqueado: false,
        },
      });

      // Invalidar todas las sesiones activas del usuario
      await prisma.sesion.updateMany({
        where: {
          usuario_id: decoded.userId.toString(),
          activa: true,
        },
        data: {
          activa: false,
          fechacierre: new Date(),
        },
      });
    } catch (error) {
      throw new Error('Token inválido o expirado');
    }
  }

  /**
   * Verifica si un token es válido
   */
  async verifySession(token: string): Promise<boolean> {
    const sesion = await prisma.sesion.findUnique({
      where: { token },
    });

    if (!sesion || !sesion.activa) {
      return false;
    }

    // Verificar si la sesión ha expirado
    if (new Date() > sesion.fechaexpiracion) {
      await prisma.sesion.update({
        where: { token },
        data: { activa: false, fechacierre: new Date() },
      });
      return false;
    }

    return true;
  }

  /**
   * Limpia sesiones expiradas (para ejecutar periódicamente)
   */
  async cleanExpiredSessions(): Promise<number> {
    const result = await prisma.sesion.updateMany({
      where: {
        activa: true,
        fechaexpiracion: {
          lt: new Date(),
        },
      },
      data: {
        activa: false,
        fechacierre: new Date(),
      },
    });

    return result.count;
  }
}
