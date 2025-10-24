import { usuario } from '@prisma/client';
import { BaseRepository } from './base.repository';

/**
 * Repositorio de Usuarios
 * 
 * Maneja las operaciones CRUD y consultas específicas para usuarios
 */
export class UsuarioRepository extends BaseRepository<usuario> {
  constructor() {
    super('usuario');
  }

  /**
   * Buscar usuario por username
   */
  async findByUsername(username: string): Promise<usuario | null> {
    return this.model.findUnique({
      where: { username },
    });
  }

  /**
   * Buscar usuario por email
   */
  async findByEmail(email: string): Promise<usuario | null> {
    return this.model.findUnique({
      where: { email },
    });
  }

  /**
   * Buscar usuario por DNI
   */
  async findByDNI(dni: string): Promise<usuario | null> {
    return this.model.findFirst({
      where: { dni },
    });
  }

  /**
   * Buscar usuario con sus roles
   */
  async findWithRoles(usuarioId: string): Promise<any> {
    return this.model.findUnique({
      where: { id: usuarioId },
      include: {
        usuariorol: {
          include: {
            rol: {
              include: {
                rolpermiso: {
                  include: {
                    permiso: true,
                  },
                },
              },
            },
          },
          where: { activo: true },
        },
      },
    });
  }

  /**
   * Buscar usuario con instituciones asignadas
   */
  async findWithInstituciones(usuarioId: string): Promise<any> {
    return this.model.findUnique({
      where: { id: usuarioId },
      include: {
        institucionusuario: {
          include: {
            configuracioninstitucion: true,
          },
          where: { activo: true },
        },
      },
    });
  }

  /**
   * Buscar usuario completo (con roles e instituciones)
   */
  async findComplete(usuarioId: string): Promise<any> {
    return this.model.findUnique({
      where: { id: usuarioId },
      include: {
        usuariorol: {
          include: {
            rol: {
              include: {
                rolpermiso: {
                  include: {
                    permiso: true,
                  },
                },
              },
            },
          },
          where: { activo: true },
        },
        institucionusuario: {
          include: {
            configuracioninstitucion: true,
          },
          where: { activo: true },
        },
      },
    });
  }

  /**
   * Verificar si existe usuario por username
   */
  async existsByUsername(username: string): Promise<boolean> {
    const count = await this.model.count({
      where: { username },
    });
    return count > 0;
  }

  /**
   * Verificar si existe usuario por email
   */
  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.model.count({
      where: { email },
    });
    return count > 0;
  }

  /**
   * Actualizar último acceso
   */
  async updateUltimoAcceso(usuarioId: string): Promise<usuario> {
    return this.model.update({
      where: { id: usuarioId },
      data: {
        ultimoacceso: new Date(),
        intentosfallidos: 0,
      },
    });
  }

  /**
   * Incrementar intentos fallidos
   */
  async incrementarIntentosFallidos(usuarioId: string): Promise<usuario> {
    return this.model.update({
      where: { id: usuarioId },
      data: {
        intentosfallidos: { increment: 1 },
      },
    });
  }

  /**
   * Bloquear usuario
   */
  async bloquear(usuarioId: string, motivo?: string): Promise<usuario> {
    return this.model.update({
      where: { id: usuarioId },
      data: {
        bloqueado: true,
        fechabloqueo: new Date(),
      },
    });
  }

  /**
   * Desbloquear usuario
   */
  async desbloquear(usuarioId: string): Promise<usuario> {
    return this.model.update({
      where: { id: usuarioId },
      data: {
        bloqueado: false,
        fechabloqueo: null,
        intentosfallidos: 0,
      },
    });
  }

  /**
   * Actualizar contraseña
   */
  async updatePassword(usuarioId: string, passwordHash: string): Promise<usuario> {
    return this.model.update({
      where: { id: usuarioId },
      data: {
        passwordhash: passwordHash,
        cambiarpassword: false,
        fechaactualizacion: new Date(),
      },
    });
  }

  /**
   * Obtener usuarios activos
   */
  async findActivos(): Promise<usuario[]> {
    return this.model.findMany({
      where: {
        activo: true,
        bloqueado: false,
      },
      orderBy: {
        nombres: 'asc',
      },
    });
  }

  /**
   * Buscar usuarios por cargo
   */
  async findByCargo(cargo: string): Promise<usuario[]> {
    return this.model.findMany({
      where: {
        cargo: { contains: cargo, mode: 'insensitive' },
        activo: true,
      },
      orderBy: {
        nombres: 'asc',
      },
    });
  }

  /**
   * Obtener permisos del usuario
   */
  async getPermisos(usuarioId: string): Promise<string[]> {
    const usuario = await this.findWithRoles(usuarioId);
    if (!usuario) return [];

    const permisos = new Set<string>();
    for (const usuarioRol of usuario.usuariorol) {
      for (const rolPermiso of usuarioRol.rol.rolpermiso) {
        permisos.add(rolPermiso.permiso.codigo);
      }
    }

    return Array.from(permisos);
  }

  /**
   * Verificar si usuario tiene un permiso específico
   */
  async hasPermiso(usuarioId: string, codigoPermiso: string): Promise<boolean> {
    const permisos = await this.getPermisos(usuarioId);
    return permisos.includes(codigoPermiso);
  }
}

export default UsuarioRepository;
