/**
 * Exportación centralizada de services
 */

export { EstudiantesService } from './estudiantes.service';
export { AnioLectivoService } from './anioLectivo.service';
export { GradoService } from './grado.service';
export { AreaCurricularService } from './areaCurricular.service';
export { CurriculoGradoService } from './curriculoGrado.service';
export { CertificadoService } from './certificado.service';

// Instancias singleton de los services
import { EstudiantesService } from './estudiantes.service';
import { AnioLectivoService } from './anioLectivo.service';
import { GradoService } from './grado.service';
import { AreaCurricularService } from './areaCurricular.service';
import { CurriculoGradoService } from './curriculoGrado.service';
import { CertificadoService } from './certificado.service';

export const estudiantesService = new EstudiantesService();
export const anioLectivoService = new AnioLectivoService();
export const gradoService = new GradoService();
export const areaCurricularService = new AreaCurricularService();
export const curriculoGradoService = new CurriculoGradoService();
export const certificadoService = new CertificadoService();
