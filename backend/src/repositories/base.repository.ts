import { PrismaClient } from '@prisma/client';
import prisma from '../config/database';

/**
 * Repositorio Base Genérico
 * 
 * Proporciona métodos CRUD básicos para cualquier modelo de Prisma
 */
export abstract class BaseRepository<T> {
  protected prisma: PrismaClient;
  protected modelName: string;
  protected _model?: any; // Para testing

  constructor(modelName: string, prismaInstance?: PrismaClient) {
    this.prisma = prismaInstance || prisma;
    this.modelName = modelName;
  }

  /**
   * Obtener el delegado del modelo
   */
  protected get model(): any {
    return this._model || (this.prisma as any)[this.modelName];
  }

  /**
   * Buscar todos los registros
   */
  async findAll(options?: any): Promise<T[]> {
    return this.model.findMany(options);
  }

  /**
   * Buscar un registro por ID
   */
  async findById(id: string): Promise<T | null> {
    return this.model.findUnique({
      where: { id },
    });
  }

  /**
   * Buscar un registro con condiciones personalizadas
   */
  async findOne(where: any): Promise<T | null> {
    return this.model.findFirst({
      where,
    });
  }

  /**
   * Buscar múltiples registros con condiciones
   */
  async findMany(where: any, options?: any): Promise<T[]> {
    return this.model.findMany({
      where,
      ...options,
    });
  }

  /**
   * Crear un nuevo registro
   */
  async create(data: any): Promise<T> {
    return this.model.create({
      data,
    });
  }

  /**
   * Actualizar un registro por ID
   */
  async update(id: string, data: any): Promise<T> {
    return this.model.update({
      where: { id },
      data,
    });
  }

  /**
   * Actualizar múltiples registros
   */
  async updateMany(where: any, data: any): Promise<number> {
    const result = await this.model.updateMany({
      where,
      data,
    });
    return result.count;
  }

  /**
   * Eliminar un registro por ID (soft delete si existe campo 'activo')
   */
  async delete(id: string, soft: boolean = true): Promise<T> {
    if (soft) {
      try {
        return await this.model.update({
          where: { id },
          data: { activo: false },
        });
      } catch (error) {
        // Si no tiene campo activo, hacer delete físico
        return this.model.delete({
          where: { id },
        });
      }
    }
    return this.model.delete({
      where: { id },
    });
  }

  /**
   * Eliminar múltiples registros
   */
  async deleteMany(where: any): Promise<number> {
    const result = await this.model.deleteMany({
      where,
    });
    return result.count;
  }

  /**
   * Contar registros
   */
  async count(where?: any): Promise<number> {
    return this.model.count({
      where,
    });
  }

  /**
   * Verificar si existe un registro
   */
  async exists(where: any): Promise<boolean> {
    const count = await this.model.count({
      where,
      take: 1,
    });
    return count > 0;
  }

  /**
   * Buscar o crear un registro
   */
  async findOrCreate(where: any, data: any): Promise<T> {
    const existing = await this.findOne(where);
    if (existing) {
      return existing;
    }
    return this.create(data);
  }

  /**
   * Upsert (crear o actualizar)
   */
  async upsert(where: any, create: any, update: any): Promise<T> {
    return this.model.upsert({
      where,
      create,
      update,
    });
  }

  /**
   * Ejecutar una transacción
   */
  async transaction<R>(
    callback: (tx: any) => Promise<R>
  ): Promise<R> {
    return this.prisma.$transaction(callback as any) as Promise<R>;
  }
}

export default BaseRepository;
