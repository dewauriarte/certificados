import { certificado } from '@prisma/client';
import { CertificadoRepository, CertificadoFilters } from '../repositories/certificado.repository';

interface CreateCertificadoData {
  estudiante_id: string;
  fechaemision: Date;
  horaemision: string;
  lugaremision: string;
  gradoscompletados?: string[];
  situacionfinal?: string;
  promediogeneral?: number;
  observacionretiros?: string;
  observaciontraslados?: string;
  observacionsiagie?: string;
  observacionpruebasubicacion?: string;
  observacionconvalidacion?: string;
  observacionotros?: string;
  ordenmerito?: number;
  usuarioemision_id?: string;
}

interface UpdateCertificadoData {
  fechaemision?: Date;
  horaemision?: string;
  lugaremision?: string;
  gradoscompletados?: string[];
  situacionfinal?: string;
  promediogeneral?: number;
  observacionretiros?: string;
  observaciontraslados?: string;
  observacionsiagie?: string;
  observacionpruebasubicacion?: string;
  observacionconvalidacion?: string;
  observacionotros?: string;
  ordenmerito?: number;
}

export class CertificadoService {
  private repository: CertificadoRepository;

  constructor() {
    this.repository = new CertificadoRepository();
  }

  /**
   * Obtener todos los certificados con filtros y paginación
   */
  async getAll(filters: CertificadoFilters) {
    return this.repository.findWithFilters(filters);
  }

  /**
   * Obtener certificado por ID
   */
  async getById(id: string): Promise<certificado> {
    const certificado = await this.repository.findById(id);
    if (!certificado) {
      throw new Error('Certificado no encontrado');
    }
    return certificado;
  }

  /**
   * Obtener certificado por código virtual
   */
  async getByCodigoVirtual(codigoVirtual: string): Promise<certificado | null> {
    return this.repository.findByCodigoVirtual(codigoVirtual);
  }

  /**
   * Obtener certificado por número
   */
  async getByNumero(numero: string): Promise<certificado | null> {
    return this.repository.findByNumero(numero);
  }

  /**
   * Obtener certificado con detalles completos
   */
  async getWithDetails(id: string) {
    const certificado = await this.repository.findWithDetails(id);
    if (!certificado) {
      throw new Error('Certificado no encontrado');
    }
    return certificado;
  }

  /**
   * Obtener certificados de un estudiante
   */
  async getByEstudiante(estudianteId: string): Promise<certificado[]> {
    return this.repository.findByEstudiante(estudianteId);
  }

  /**
   * Crear nuevo certificado
   */
  async create(data: CreateCertificadoData): Promise<certificado> {
    // Generar código virtual único
    const codigovirtual = await this.generateCodigoVirtual();

    // Verificar que el estudiante no tenga un certificado activo reciente
    const certificadosEstudiante = await this.repository.findByEstudiante(data.estudiante_id);
    const tieneActivo = certificadosEstudiante.some(
      (cert) => cert.estado === 'EMITIDO' && !cert.esrectificacion
    );

    if (tieneActivo) {
      throw new Error(
        'El estudiante ya tiene un certificado emitido. Si desea generar uno nuevo, debe anular el anterior o crear una rectificación.'
      );
    }

    // Validar promedio general
    if (data.promediogeneral !== undefined) {
      if (data.promediogeneral < 0 || data.promediogeneral > 20) {
        throw new Error('El promedio general debe estar entre 0 y 20');
      }
    }

    // Crear el certificado
    const certificado = await this.repository.create({
      codigovirtual,
      estudiante_id: data.estudiante_id,
      fechaemision: data.fechaemision,
      horaemision: data.horaemision,
      lugaremision: data.lugaremision,
      gradoscompletados: data.gradoscompletados,
      situacionfinal: data.situacionfinal,
      promediogeneral: data.promediogeneral,
      observacionretiros: data.observacionretiros,
      observaciontraslados: data.observaciontraslados,
      observacionsiagie: data.observacionsiagie,
      observacionpruebasubicacion: data.observacionpruebasubicacion,
      observacionconvalidacion: data.observacionconvalidacion,
      observacionotros: data.observacionotros,
      ordenmerito: data.ordenmerito,
      usuarioemision_id: data.usuarioemision_id,
      estado: 'EMITIDO',
      version: 1,
      esrectificacion: false,
    });

    return certificado;
  }

  /**
   * Actualizar certificado
   */
  async update(id: string, data: UpdateCertificadoData): Promise<certificado> {
    // Verificar que el certificado existe
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new Error('Certificado no encontrado');
    }

    // No permitir actualizar certificados anulados
    if (existing.estado === 'ANULADO') {
      throw new Error('No se puede actualizar un certificado anulado');
    }

    // Validar promedio general si se proporciona
    if (data.promediogeneral !== undefined) {
      if (data.promediogeneral < 0 || data.promediogeneral > 20) {
        throw new Error('El promedio general debe estar entre 0 y 20');
      }
    }

    return this.repository.update(id, data);
  }

  /**
   * Anular un certificado
   */
  async anular(id: string, usuarioId: string, motivo: string): Promise<certificado> {
    // Verificar que el certificado existe
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new Error('Certificado no encontrado');
    }

    // Verificar que no esté ya anulado
    if (existing.estado === 'ANULADO') {
      throw new Error('El certificado ya está anulado');
    }

    // Validar motivo
    if (!motivo || motivo.trim().length < 10) {
      throw new Error('Debe proporcionar un motivo de anulación válido (mínimo 10 caracteres)');
    }

    return this.repository.anular(id, usuarioId, motivo);
  }

  /**
   * Generar PDF del certificado
   */
  async generarPdf(id: string): Promise<{ url: string; hash: string }> {
    // Verificar que el certificado existe
    const certificado = await this.repository.findWithDetails(id);
    if (!certificado) {
      throw new Error('Certificado no encontrado');
    }

    // Verificar que esté emitido
    if (certificado.estado !== 'EMITIDO') {
      throw new Error('Solo se pueden generar PDFs de certificados emitidos');
    }

    // TODO: Implementar generación de PDF con biblioteca (pdfkit, puppeteer, etc.)
    // Por ahora retornamos datos simulados
    const url = `/uploads/certificados/${id}.pdf`;
    const hash = this.generateHash(certificado);

    // Actualizar el certificado con la URL del PDF
    await this.repository.updatePdfUrl(id, url, hash);

    return { url, hash };
  }

  /**
   * Obtener estadísticas de certificados
   */
  async getEstadisticas() {
    return this.repository.getEstadisticas();
  }

  /**
   * Eliminar certificado (solo administradores)
   */
  async delete(id: string): Promise<void> {
    // Verificar que el certificado existe
    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new Error('Certificado no encontrado');
    }

    // Solo permitir eliminar certificados anulados
    if (existing.estado !== 'ANULADO') {
      throw new Error('Solo se pueden eliminar certificados anulados');
    }

    await this.repository.delete(id);
  }

  /**
   * Buscar certificados (búsqueda general)
   */
  async search(query: string, filters: CertificadoFilters) {
    // Agregar el query a los filtros
    const searchFilters: CertificadoFilters = {
      ...filters,
      estudiante: query,
    };

    return this.repository.findWithFilters(searchFilters);
  }

  /**
   * Generar código virtual único para el certificado
   */
  private async generateCodigoVirtual(): Promise<string> {
    const year = new Date().getFullYear();
    let attempts = 0;
    const maxAttempts = 10;

    while (attempts < maxAttempts) {
      // Generar número aleatorio de 6 dígitos
      const random = Math.floor(100000 + Math.random() * 900000);
      const codigo = `CERT-${year}-${random}`;

      // Verificar que no existe
      const exists = await this.repository.existsByCodigoVirtual(codigo);
      if (!exists) {
        return codigo;
      }

      attempts++;
    }

    throw new Error('No se pudo generar un código virtual único');
  }

  /**
   * Generar hash del certificado para verificación
   */
  private generateHash(certificado: any): string {
    // TODO: Implementar generación de hash SHA-256 con datos del certificado
    const data = `${certificado.id}${certificado.codigovirtual}${certificado.fechaemision}`;
    // Simulación simple - en producción usar crypto
    return Buffer.from(data).toString('base64').substring(0, 64);
  }
}

