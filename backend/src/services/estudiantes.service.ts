import { estudiante } from '@prisma/client';
import { EstudianteRepository } from '../repositories/estudiante.repository';

interface CreateEstudianteData {
  dni: string;
  apellidopaterno: string;
  apellidomaterno: string;
  nombres: string;
  fechanacimiento: Date;
  lugarnacimiento?: string;
  sexo?: 'M' | 'F';
  email?: string;
  telefono?: string;
  direccion?: string;
  observaciones?: string;
}

interface UpdateEstudianteData {
  apellidopaterno?: string;
  apellidomaterno?: string;
  nombres?: string;
  fechanacimiento?: Date;
  lugarnacimiento?: string;
  sexo?: 'M' | 'F';
  email?: string;
  telefono?: string;
  direccion?: string;
  observaciones?: string;
  estado?: string;
}

interface SearchParams {
  institucionId: string;
  nombre?: string;
  dni?: string;
  estado?: string;
  page?: number;
  limit?: number;
}

export class EstudiantesService {
  private repository: EstudianteRepository;

  constructor() {
    this.repository = new EstudianteRepository();
  }

  /**
   * Obtener todos los estudiantes con paginación
   */
  async getAll(institucionId: string, page: number = 1, limit: number = 10) {
    return this.repository.search({
      institucionId,
      page,
      limit,
    });
  }

  /**
   * Obtener estudiante por ID
   */
  async getById(id: string): Promise<estudiante | null> {
    return this.repository.findById(id);
  }

  /**
   * Buscar estudiantes con filtros
   */
  async search(params: SearchParams) {
    return this.repository.search(params);
  }

  /**
   * Crear nuevo estudiante
   */
  async create(data: CreateEstudianteData, institucionId: string): Promise<estudiante> {
    // Validar DNI único por institución
    const existente = await this.repository.findByDNI(data.dni, institucionId);
    if (existente) {
      throw new Error('Ya existe un estudiante con este DNI en la institución');
    }

    // Convertir fecha de string a Date
    const fechanacimiento = typeof data.fechanacimiento === 'string'
      ? new Date(data.fechanacimiento)
      : data.fechanacimiento;

    // Validar que la fecha de nacimiento sea razonable (entre 1900 y hoy)
    const anioNacimiento = fechanacimiento.getFullYear();
    const anioActual = new Date().getFullYear();
    if (anioNacimiento < 1900 || anioNacimiento > anioActual) {
      throw new Error('La fecha de nacimiento debe estar entre 1900 y el año actual');
    }

    // NOTA: nombrecompleto es una columna generada por la BD,
    // se creará automáticamente a partir de nombres/apellidos

    // Crear estudiante (institucion_id se asigna automáticamente por BD)
    return this.repository.create({
      ...data,
      fechanacimiento,
      estado: 'ACTIVO',
    });
  }

  /**
   * Actualizar estudiante
   */
  async update(id: string, data: UpdateEstudianteData): Promise<estudiante> {
    const estudiante = await this.repository.findById(id);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }

    // Convertir fecha de string a Date si viene como string
    const updateData: any = { ...data };
    if (data.fechanacimiento) {
      updateData.fechanacimiento = new Date(data.fechanacimiento);
    }

    // IMPORTANTE: Eliminar nombrecompleto del objeto porque es una columna generada por la BD
    // La BD lo actualizará automáticamente cuando se actualicen nombres/apellidos
    delete updateData.nombrecompleto;

    return this.repository.update(id, {
      ...updateData,
      fechaactualizacion: new Date(),
    });
  }

  /**
   * Eliminar estudiante (soft delete)
   */
  async delete(id: string): Promise<estudiante> {
    const estudiante = await this.repository.findById(id);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }

    return this.repository.updateEstado(id, 'INACTIVO');
  }

  /**
   * Cambiar estado de estudiante
   */
  async changeEstado(id: string, nuevoEstado: 'ACTIVO' | 'INACTIVO'): Promise<estudiante> {
    const estudiante = await this.repository.findById(id);
    if (!estudiante) {
      throw new Error('Estudiante no encontrado');
    }

    return this.repository.updateEstado(id, nuevoEstado);
  }

  /**
   * Obtener estudiantes activos
   */
  async getActivos(institucionId: string): Promise<estudiante[]> {
    return this.repository.findActivos(institucionId);
  }

  /**
   * Buscar por DNI
   */
  async findByDni(dni: string, institucionId: string): Promise<estudiante | null> {
    return this.repository.findByDNI(dni, institucionId);
  }

  /**
   * Obtener estudiante con matrículas
   */
  async getWithMatriculas(id: string) {
    return this.repository.findWithMatriculas(id);
  }

  /**
   * Obtener estudiante con certificados
   */
  async getWithCertificados(id: string) {
    return this.repository.findWithCertificados(id);
  }

  /**
   * Contar estudiantes por institución
   */
  async count(institucionId: string, estado?: string): Promise<number> {
    return this.repository.countByInstitucion(institucionId, estado);
  }

  // ============================================
  // MÉTODOS AUXILIARES
  // ============================================

  /**
   * Calcular edad a partir de fecha de nacimiento
   */
  private calcularEdad(fechaNacimiento: Date): number {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    
    return edad;
  }

  /**
   * Formatear nombre completo
   */
  private formatearNombreCompleto(
    nombres: string,
    apellidoPaterno: string,
    apellidoMaterno: string
  ): string {
    return `${nombres.trim()} ${apellidoPaterno.trim()} ${apellidoMaterno.trim()}`;
  }

  /**
   * Validar DNI (8 dígitos)
   */
  private validarDNI(dni: string): boolean {
    return /^\d{8}$/.test(dni);
  }
}

export default EstudiantesService;
