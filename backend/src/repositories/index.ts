/**
 * Exportación centralizada de repositories
 */

export { BaseRepository } from './base.repository';
export { EstudianteRepository } from './estudiante.repository';
export { UsuarioRepository } from './usuario.repository';
export { AnioLectivoRepository } from './anioLectivo.repository';
export { GradoRepository } from './grado.repository';
export { NivelEducativoRepository } from './nivelEducativo.repository';
export { AreaCurricularRepository } from './areaCurricular.repository';
export { CurriculoGradoRepository } from './curriculoGrado.repository';
export { CertificadoRepository } from './certificado.repository';

// Instancias singleton de los repositories
import { EstudianteRepository } from './estudiante.repository';
import { UsuarioRepository } from './usuario.repository';
import { AnioLectivoRepository } from './anioLectivo.repository';
import { GradoRepository } from './grado.repository';
import { NivelEducativoRepository } from './nivelEducativo.repository';
import { AreaCurricularRepository } from './areaCurricular.repository';
import { CurriculoGradoRepository } from './curriculoGrado.repository';
import { CertificadoRepository } from './certificado.repository';

export const estudianteRepository = new EstudianteRepository();
export const usuarioRepository = new UsuarioRepository();
export const anioLectivoRepository = new AnioLectivoRepository();
export const gradoRepository = new GradoRepository();
export const nivelEducativoRepository = new NivelEducativoRepository();
export const areaCurricularRepository = new AreaCurricularRepository();
export const curriculoGradoRepository = new CurriculoGradoRepository();
export const certificadoRepository = new CertificadoRepository();
