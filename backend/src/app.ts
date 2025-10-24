import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.routes';
import estudiantesRoutes from './routes/estudiantes.routes';
import configuracionInstitucionRoutes from './routes/configuracionInstitucion.routes';
import anioLectivoRoutes from './routes/anioLectivo.routes';
import gradoRoutes from './routes/grado.routes';
import areaCurricularRoutes from './routes/areaCurricular.routes';
import curriculoGradoRoutes from './routes/curriculoGrado.routes';
import certificadoRoutes from './routes/certificado.routes';

const app: Application = express();

// Middleware de seguridad
app.use(helmet());

// CORS configurado para red local y producción
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : true, // Permite cualquier origen en desarrollo
  credentials: true
}));

// Parseo de JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logger middleware - Para debug
app.use((req: Request, res: Response, next) => {
  console.log(`📥 ${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Rutas de autenticación
app.use('/api/auth', authRoutes);

// Rutas de estudiantes
app.use('/api/estudiantes', estudiantesRoutes);

// Rutas de configuración institucional
app.use('/api/configuracion-institucion', configuracionInstitucionRoutes);

// Rutas de configuración académica (Sprint 5)
app.use('/api/anios-lectivos', anioLectivoRoutes);
app.use('/api/grados', gradoRoutes);
app.use('/api/areas-curriculares', areaCurricularRoutes);
app.use('/api/curriculo', curriculoGradoRoutes);

// Rutas de certificados
app.use('/api/certificados', certificadoRoutes);

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Ruta de prueba
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'API Sistema de Certificados - Backend funcionando correctamente',
    version: '1.0.0'
  });
});

export default app;
