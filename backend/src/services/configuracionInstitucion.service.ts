import { ConfiguracionInstitucionRepository } from '../repositories/configuracionInstitucion.repository';
import type { configuracioninstitucion } from '@prisma/client';

/**
 * Servicio de Configuración de Institución
 *
 * Maneja la lógica de negocio para la configuración institucional
 */
export class ConfiguracionInstitucionService {
  private repository: ConfiguracionInstitucionRepository;

  constructor() {
    this.repository = new ConfiguracionInstitucionRepository();
  }

  /**
   * Obtener la institución activa
   */
  async getInstitucionActiva(): Promise<configuracioninstitucion | null> {
    return this.repository.findActiva();
  }

  /**
   * Obtener institución por ID
   */
  async getById(id: string): Promise<configuracioninstitucion | null> {
    return this.repository.findById(id);
  }

  /**
   * Obtener todas las instituciones
   */
  async getAll(includeInactivas: boolean = false): Promise<configuracioninstitucion[]> {
    return this.repository.findAll(includeInactivas);
  }

  /**
   * Crear una nueva institución
   */
  async create(data: {
    codigomodular: string;
    nombre: string;
    ugel: string;
    distrito: string;
    provincia?: string;
    departamento?: string;
    direccion?: string;
    telefono?: string;
    email?: string;
    logo_url?: string;
    nombredirector?: string;
    cargodirector?: string;
    firma_url?: string;
    textolegal?: string;
  }): Promise<configuracioninstitucion> {
    // Validar que no exista el código modular
    const exists = await this.repository.existsByCodigoModular(data.codigomodular);
    if (exists) {
      throw new Error('Ya existe una institución con este código modular');
    }

    // Validar email si se proporciona
    if (data.email && !this.isValidEmail(data.email)) {
      throw new Error('El email proporcionado no es válido');
    }

    // Verificar si ya existe una institución activa
    const hasActiva = await this.repository.hasActivaInstitucion();

    return this.repository.create({
      ...data,
      activo: !hasActiva, // Solo activa si no hay otra activa
      fechaactualizacion: new Date(),
    });
  }

  /**
   * Actualizar información de la institución
   */
  async update(
    id: string,
    data: Partial<Omit<configuracioninstitucion, 'id' | 'codigomodular'>>
  ): Promise<configuracioninstitucion> {
    const institucion = await this.repository.findById(id);
    if (!institucion) {
      throw new Error('Institución no encontrada');
    }

    // Validar email si se proporciona
    if (data.email && !this.isValidEmail(data.email)) {
      throw new Error('El email proporcionado no es válido');
    }

    return this.repository.updateInstitucion(id, data);
  }

  /**
   * Establecer una institución como activa
   */
  async setActiva(id: string): Promise<configuracioninstitucion> {
    const institucion = await this.repository.findById(id);
    if (!institucion) {
      throw new Error('Institución no encontrada');
    }

    return this.repository.setActiva(id);
  }

  /**
   * Eliminar una institución (soft delete)
   */
  async delete(id: string): Promise<configuracioninstitucion> {
    const institucion = await this.repository.findById(id);
    if (!institucion) {
      throw new Error('Institución no encontrada');
    }

    if (institucion.activo) {
      throw new Error('No se puede eliminar la institución activa. Active otra institución primero.');
    }

    return this.repository.delete(id);
  }

  /**
   * Obtener estadísticas de la institución
   */
  async getEstadisticas() {
    const total = await this.repository.count();
    const activas = await this.repository.count(true);
    const inactivas = await this.repository.count(false);

    return {
      total,
      activas,
      inactivas,
    };
  }

  /**
   * Validar email
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

export default ConfiguracionInstitucionService;
