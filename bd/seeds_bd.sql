-- ============================================
-- SEEDS - DATOS INICIALES
-- Sistema de Certificados
-- ============================================

-- ============================================
-- 1. CONFIGURACIÓN DE LA INSTITUCIÓN
-- ============================================

INSERT INTO ConfiguracionInstitucion (
    codigoModular,
    nombre,
    ugel,
    distrito,
    provincia,
    departamento,
    direccion,
    telefono,
    email,
    nombreDirector,
    cargoDirector,
    textoLegal
) VALUES (
    '0401234',
    'INSTITUCIÓN EDUCATIVA SECUNDARIA MODELO',
    'UGEL PUNO',
    'ACORA',
    'PUNO',
    'PUNO',
    'Jr. Ejemplo 123',
    '051-123456',
    'colegio@ejemplo.edu.pe',
    'Juan Pérez García',
    'Director',
    'El certificado de estudios debe contar con la firma del funcionario responsable de la emisión para tener validez, conforme con la Resolución Ministerial N° 432-2020-MINEDU.'
);

-- ============================================
-- 2. NIVELES EDUCATIVOS
-- ============================================
-- Nota: institucion_id se asigna automáticamente

INSERT INTO NivelEducativo (codigo, nombre, descripcion, orden) VALUES
    ('INICIAL', 'Educación Inicial', 'Nivel de educación inicial', 1),
    ('PRIMARIA', 'Educación Primaria', 'Nivel de educación primaria', 2),
    ('SECUNDARIA', 'Educación Secundaria', 'Nivel de educación secundaria', 3);

-- ============================================
-- 3. GRADOS DE SECUNDARIA
-- ============================================
-- Nota: institucion_id se asigna automáticamente

INSERT INTO Grado (numero, nombre, nombreCorto, orden) VALUES
    (1, 'PRIMER GRADO', '1ro', 1),
    (2, 'SEGUNDO GRADO', '2do', 2),
    (3, 'TERCER GRADO', '3ro', 3),
    (4, 'CUARTO GRADO', '4to', 4),
    (5, 'QUINTO GRADO', '5to', 5);

-- ============================================
-- 4. AÑOS LECTIVOS
-- ============================================

INSERT INTO AnioLectivo (anio, fechaInicio, fechaFin, activo) VALUES
                                                                  (2020, '2020-03-01', '2020-12-20', false),
                                                                  (2021, '2021-03-01', '2021-12-20', false),
                                                                  (2022, '2022-03-01', '2022-12-20', false),
                                                                  (2023, '2023-03-01', '2023-12-20', false),
                                                                  (2024, '2024-03-01', '2024-12-20', false),
                                                                  (2025, '2025-03-01', '2025-12-20', true);

-- ============================================
-- 4. SECCIONES POR GRADO Y AÑO
-- ============================================

-- Secciones para 2024
INSERT INTO Seccion (nombre, grado_id, anioLectivo_id, capacidad)
SELECT
    s.nombre,
    g.id,
    a.id,
    30
FROM (VALUES ('A'), ('B'), ('C')) AS s(nombre)
         CROSS JOIN Grado g
         CROSS JOIN AnioLectivo a
WHERE a.anio = 2024;

-- Secciones para 2025
INSERT INTO Seccion (nombre, grado_id, anioLectivo_id, capacidad)
SELECT
    s.nombre,
    g.id,
    a.id,
    30
FROM (VALUES ('A'), ('B'), ('C')) AS s(nombre)
         CROSS JOIN Grado g
         CROSS JOIN AnioLectivo a
WHERE a.anio = 2025;

-- ============================================
-- 5. ÁREAS CURRICULARES
-- ============================================

INSERT INTO AreaCurricular (codigo, nombre, orden, esCompetenciaTransversal) VALUES
                                                                                 ('MAT', 'MATEMATICA', 1, false),
                                                                                 ('COM', 'COMUNICACION', 2, false),
                                                                                 ('ING', 'INGLES', 3, false),
                                                                                 ('CYT', 'CIENCIA Y TECNOLOGIA', 4, false),
                                                                                 ('CS', 'CIENCIAS SOCIALES', 5, false),
                                                                                 ('DPCC', 'DESARROLLO PERSONAL, CIUDADANIA Y CIVICA', 6, false),
                                                                                 ('EPT', 'EDUCACION PARA EL TRABAJO', 7, false),
                                                                                 ('EF', 'EDUCACION FISICA', 8, false),
                                                                                 ('ER', 'EDUCACION RELIGIOSA', 9, false),
                                                                                 ('AYC', 'ARTE Y CULTURA', 10, false),
                                                                                 ('HGE', 'HISTORIA, GEOGRAFIA Y ECONOMIA', 11, false),
                                                                                 ('FCC', 'FORMACION CIUDADANA Y CIVICA', 12, false),
                                                                                 ('PFRH', 'PERSONA, FAMILIA Y RELACIONES HUMANAS', 13, false),
                                                                                 ('CTA', 'CIENCIA, TECNOLOGIA Y AMBIENTE', 14, false),
                                                                                 ('ARTE', 'ARTE', 15, false),
                                                                                 ('CSL', 'CASTELLANO COMO SEGUNDA LENGUA', 16, false),
                                                                                 ('COMP', 'COMPORTAMIENTO', 99, false);

-- ============================================
-- 6. CURRÍCULO POR GRADO (2024-2025)
-- ============================================

-- Asociar todas las áreas a todos los grados para 2024 y 2025
INSERT INTO CurriculoGrado (area_id, grado_id, anioLectivo_id, orden)
SELECT
    ac.id,
    g.id,
    al.id,
    ac.orden
FROM AreaCurricular ac
         CROSS JOIN Grado g
         CROSS JOIN AnioLectivo al
WHERE al.anio IN (2024, 2025);

-- ============================================
-- 7. PERIODOS ACADÉMICOS
-- ============================================

-- Bimestres para 2024
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Bimestre ' || p.num,
    al.id,
    p.num,
    CASE p.num
        WHEN 1 THEN '2024-03-01'::DATE
        WHEN 2 THEN '2024-05-15'::DATE
        WHEN 3 THEN '2024-08-01'::DATE
        WHEN 4 THEN '2024-10-15'::DATE
END,
    CASE p.num
        WHEN 1 THEN '2024-05-14'::DATE
        WHEN 2 THEN '2024-07-31'::DATE
        WHEN 3 THEN '2024-10-14'::DATE
        WHEN 4 THEN '2024-12-20'::DATE
END,
    'BIMESTRE'
FROM (VALUES (1), (2), (3), (4)) AS p(num)
CROSS JOIN AnioLectivo al
WHERE al.anio = 2024;

-- Periodo anual 2024 (para promedios finales)
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Anual',
    id,
    5,
    '2024-03-01'::DATE,
    '2024-12-20'::DATE,
    'ANUAL'
FROM AnioLectivo
WHERE anio = 2024;

-- Bimestres para 2025
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Bimestre ' || p.num,
    al.id,
    p.num,
    CASE p.num
        WHEN 1 THEN '2025-03-01'::DATE
        WHEN 2 THEN '2025-05-15'::DATE
        WHEN 3 THEN '2025-08-01'::DATE
        WHEN 4 THEN '2025-10-15'::DATE
END,
    CASE p.num
        WHEN 1 THEN '2025-05-14'::DATE
        WHEN 2 THEN '2025-07-31'::DATE
        WHEN 3 THEN '2025-10-14'::DATE
        WHEN 4 THEN '2025-12-20'::DATE
END,
    'BIMESTRE'
FROM (VALUES (1), (2), (3), (4)) AS p(num)
CROSS JOIN AnioLectivo al
WHERE al.anio = 2025;

-- Periodo anual 2025
INSERT INTO Periodo (nombre, anioLectivo_id, orden, fechaInicio, fechaFin, tipo)
SELECT
    'Anual',
    id,
    5,
    '2025-03-01'::DATE,
    '2025-12-20'::DATE,
    'ANUAL'
FROM AnioLectivo
WHERE anio = 2025;

-- ============================================
-- 8. ROLES DEL SISTEMA
-- ============================================

INSERT INTO Rol (codigo, nombre, descripcion, nivel) VALUES
    ('ADMIN', 'Administrador', 'Administrador del sistema con acceso total', 1),
    ('DIRECCION', 'Direccion', 'Director - Firma y sella certificados', 2),
    ('MESA_PARTES', 'Mesa de Partes', 'Registra solicitudes y gestiona tramites', 3),
    ('ENCARGADO_UGEL', 'Encargado UGEL', 'Valida y autoriza certificados oficialmente', 4),
    ('ENCARGADO_CAJA', 'Encargado/Caja', 'Valida pagos, documentos y procesa solicitudes', 5),
    ('ENCARGADO_SIAGEC', 'Encargado SIAGEC', 'Gestion final de certificados digitales', 6),
    ('PUBLICO', 'Usuario Publico', 'Ciudadanos que solicitan certificados', 7);

-- ============================================
-- 9. PERMISOS DEL SISTEMA
-- ============================================

INSERT INTO Permiso (codigo, nombre, modulo) VALUES
-- Estudiantes
('EST_VER', 'Ver estudiantes', 'ESTUDIANTES'),
('EST_CREAR', 'Crear estudiantes', 'ESTUDIANTES'),
('EST_EDITAR', 'Editar estudiantes', 'ESTUDIANTES'),
('EST_ELIMINAR', 'Eliminar estudiantes', 'ESTUDIANTES'),

-- Matrículas
('MAT_VER', 'Ver matrículas', 'MATRICULAS'),
('MAT_CREAR', 'Crear matrículas', 'MATRICULAS'),
('MAT_EDITAR', 'Editar matrículas', 'MATRICULAS'),

-- Notas
('NOT_VER', 'Ver notas', 'NOTAS'),
('NOT_CREAR', 'Registrar notas', 'NOTAS'),
('NOT_EDITAR', 'Editar notas', 'NOTAS'),
('NOT_VALIDAR', 'Validar notas', 'NOTAS'),

-- Actas
('ACT_VER', 'Ver actas', 'ACTAS'),
('ACT_SUBIR', 'Subir actas', 'ACTAS'),
('ACT_PROCESAR', 'Procesar actas con IA', 'ACTAS'),
('ACT_EXPORTAR', 'Exportar a Excel', 'ACTAS'),

-- Certificados
('CERT_VER', 'Ver certificados', 'CERTIFICADOS'),
('CERT_GENERAR', 'Generar certificados', 'CERTIFICADOS'),
('CERT_FIRMAR', 'Firmar certificados', 'CERTIFICADOS'),
('CERT_ANULAR', 'Anular certificados', 'CERTIFICADOS'),
('CERT_DESCARGAR', 'Descargar certificados', 'CERTIFICADOS'),

-- Solicitudes
('SOL_VER', 'Ver solicitudes', 'SOLICITUDES'),
('SOL_CREAR', 'Crear solicitudes', 'SOLICITUDES'),
('SOL_PROCESAR', 'Procesar solicitudes', 'SOLICITUDES'),
('SOL_APROBAR', 'Aprobar solicitudes', 'SOLICITUDES'),
('SOL_ENTREGAR', 'Entregar solicitudes', 'SOLICITUDES'),

-- Pagos
('PAG_VER', 'Ver pagos', 'PAGOS'),
('PAG_REGISTRAR', 'Registrar pagos', 'PAGOS'),
('PAG_CONCILIAR', 'Conciliar pagos', 'PAGOS'),

-- Usuarios
('USU_VER', 'Ver usuarios', 'USUARIOS'),
('USU_CREAR', 'Crear usuarios', 'USUARIOS'),
('USU_EDITAR', 'Editar usuarios', 'USUARIOS'),
('USU_ELIMINAR', 'Eliminar usuarios', 'USUARIOS'),
('USU_ROLES', 'Asignar roles', 'USUARIOS'),

-- Reportes
('REP_ESTUDIANTES', 'Reporte de estudiantes', 'REPORTES'),
('REP_NOTAS', 'Reporte de notas', 'REPORTES'),
('REP_CERTIFICADOS', 'Reporte de certificados', 'REPORTES'),
('REP_SOLICITUDES', 'Reporte de solicitudes', 'REPORTES'),

-- Configuración
('CONF_VER', 'Ver configuración', 'CONFIGURACION'),
('CONF_EDITAR', 'Editar configuración', 'CONFIGURACION'),

-- Auditoría
('AUD_VER', 'Ver auditoría', 'AUDITORIA');

-- ============================================
-- 10. ASIGNACIÓN DE PERMISOS A ROLES
-- ============================================

-- Administrador: TODOS los permisos
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
CROSS JOIN Permiso p
WHERE r.codigo = 'ADMIN';

-- Direccion: Firma, sella y autoriza certificados
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
CROSS JOIN Permiso p
WHERE r.codigo = 'DIRECCION'
AND p.codigo IN (
    'CERT_VER', 'CERT_FIRMAR', 'CERT_DESCARGAR',
    'SOL_VER', 'SOL_APROBAR',
    'REP_CERTIFICADOS', 'REP_SOLICITUDES',
    'AUD_VER'
);

-- Mesa de Partes: Registra solicitudes, gestiona tramites
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
CROSS JOIN Permiso p
WHERE r.codigo = 'MESA_PARTES'
AND p.codigo IN (
    'EST_VER',
    'SOL_VER', 'SOL_CREAR', 'SOL_PROCESAR', 'SOL_ENTREGAR',
    'CERT_VER', 'CERT_DESCARGAR',
    'PAG_VER',
    'REP_SOLICITUDES'
);

-- Encargado UGEL: Valida y autoriza certificados oficialmente
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
CROSS JOIN Permiso p
WHERE r.codigo = 'ENCARGADO_UGEL'
AND p.codigo IN (
    'EST_VER',
    'CERT_VER', 'CERT_GENERAR', 'CERT_DESCARGAR',
    'SOL_VER', 'SOL_APROBAR',
    'NOT_VER', 'NOT_VALIDAR',
    'ACT_VER',
    'REP_CERTIFICADOS'
);

-- Encargado/Caja: Valida pagos, documentos y procesa solicitudes
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
CROSS JOIN Permiso p
WHERE r.codigo = 'ENCARGADO_CAJA'
AND p.codigo IN (
    'EST_VER', 'EST_CREAR', 'EST_EDITAR',
    'MAT_VER',
    'NOT_VER',
    'ACT_VER', 'ACT_SUBIR', 'ACT_PROCESAR', 'ACT_EXPORTAR',
    'CERT_VER', 'CERT_DESCARGAR',
    'SOL_VER', 'SOL_PROCESAR',
    'PAG_VER', 'PAG_REGISTRAR', 'PAG_CONCILIAR',
    'REP_ESTUDIANTES', 'REP_SOLICITUDES'
);

-- Encargado SIAGEC: Gestion final de certificados digitales
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
CROSS JOIN Permiso p
WHERE r.codigo = 'ENCARGADO_SIAGEC'
AND p.codigo IN (
    'EST_VER',
    'MAT_VER',
    'CERT_VER', 'CERT_GENERAR', 'CERT_DESCARGAR', 'CERT_ANULAR',
    'SOL_VER',
    'NOT_VER',
    'ACT_VER',
    'REP_CERTIFICADOS',
    'CONF_VER'
);

-- Usuario Publico: Solicita y consulta certificados
INSERT INTO RolPermiso (rol_id, permiso_id)
SELECT r.id, p.id
FROM Rol r
CROSS JOIN Permiso p
WHERE r.codigo = 'PUBLICO'
AND p.codigo IN (
    'SOL_VER', 'SOL_CREAR',
    'CERT_VER', 'CERT_DESCARGAR',
    'PAG_VER', 'PAG_REGISTRAR'
);

-- ============================================
-- 11. TIPOS DE SOLICITUD
-- ============================================
-- Nota: institucion_id se asigna automáticamente

INSERT INTO TipoSolicitud (codigo, nombre, descripcion, requierePago, montoBase, tiempoEntregaDias) VALUES
    ('CERT_NORMAL', 'Certificado de Estudios Normal', 'Certificado de estudios con entrega en 7 días', true, 30.00, 7),
    ('CERT_EXPRESS', 'Certificado de Estudios Express', 'Certificado de estudios con entrega en 48 horas', true, 60.00, 2),
    ('CERT_DIGITAL', 'Certificado de Estudios Digital', 'Certificado de estudios en formato digital PDF', true, 20.00, 1),
    ('CERT_GRATUITO', 'Certificado de Estudios Gratuito', 'Certificado de estudios sin costo (primera vez)', false, 0.00, 10);

-- ============================================
-- 12. METODOS DE PAGO
-- ============================================

INSERT INTO MetodoPago (institucion_id, codigo, nombre, tipo, descripcion, requiereValidacion, comisionPorcentaje, comisionFija, activo)
SELECT 
    (SELECT id FROM ConfiguracionInstitucion WHERE activo = true LIMIT 1),
    mp.codigo,
    mp.nombre,
    mp.tipo,
    mp.descripcion,
    mp.requiereValidacion,
    mp.comisionPorcentaje,
    mp.comisionFija,
    mp.activo
FROM (VALUES
    ('YAPE', 'Yape', 'BILLETERA_DIGITAL', 'Transferencia mediante Yape', true, 0.00, 0.00, true),
    ('PLIN', 'Plin', 'BILLETERA_DIGITAL', 'Transferencia mediante Plin', true, 0.00, 0.00, true),
    ('POS_VISA', 'POS Visa/Mastercard', 'POS', 'Pago con tarjeta en terminal POS', true, 3.50, 0.00, true),
    ('EFECTIVO', 'Efectivo', 'EFECTIVO', 'Pago en efectivo en caja', false, 0.00, 0.00, true),
    ('TRANSFERENCIA', 'Transferencia Bancaria', 'TRANSFERENCIA', 'Transferencia bancaria', true, 0.00, 0.00, true),
    ('QR_BCP', 'QR BCP', 'QR', 'Pago mediante QR del BCP', true, 0.00, 0.00, true)
) AS mp(codigo, nombre, tipo, descripcion, requiereValidacion, comisionPorcentaje, comisionFija, activo);

-- ============================================
-- 13. PASARELAS DE PAGO (OPCIONAL)
-- ============================================
-- Configuracion basica de pasarelas disponibles en Peru
-- Las credenciales reales deben configurarse en produccion

INSERT INTO PasarelaPago (institucion_id, codigo, nombre, descripcion, ambiente, activo)
SELECT 
    (SELECT id FROM ConfiguracionInstitucion WHERE activo = true LIMIT 1),
    pp.codigo,
    pp.nombre,
    pp.descripcion,
    pp.ambiente,
    pp.activo
FROM (VALUES
    ('NIUBIZ', 'Niubiz (Visanet)', 'Pasarela de pagos Niubiz - Visanet Peru', 'SANDBOX', false),
    ('CULQI', 'Culqi', 'Pasarela de pagos Culqi Peru', 'SANDBOX', false),
    ('MERCADOPAGO', 'Mercado Pago', 'Pasarela de pagos Mercado Pago', 'SANDBOX', false),
    ('IZIPAY', 'Izipay', 'Pasarela de pagos Izipay (BCP)', 'SANDBOX', false)
) AS pp(codigo, nombre, descripcion, ambiente, activo);

-- ============================================
-- 14. USUARIO ADMINISTRADOR INICIAL
-- ============================================

-- Contraseña: admin123 (cambiar en producción)
-- Hash generado con bcrypt
INSERT INTO Usuario (
    username,
    email,
    passwordHash,
    nombres,
    apellidos,
    cargo,
    activo,
    cambiarPassword
) VALUES (
    'admin',
    'admin@colegio.edu.pe',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', -- admin123
    'Administrador',
    'Sistema',
    'Administrador del Sistema',
    true,
    true
);

-- Asignar rol de administrador
INSERT INTO UsuarioRol (usuario_id, rol_id)
SELECT u.id, r.id
FROM Usuario u
         CROSS JOIN Rol r
WHERE u.username = 'admin'
  AND r.codigo = 'ADMIN';

-- ============================================
-- 15. PARÁMETROS DEL SISTEMA
-- ============================================

INSERT INTO Parametro (codigo, nombre, valor, tipo, descripcion, modificable) VALUES
                                                                                  ('CERT_TIEMPO_VALIDEZ', 'Tiempo de validez del certificado', '10', 'INT', 'Años de validez del certificado', true),
                                                                                  ('CERT_PREFIJO_CODIGO', 'Prefijo del código virtual', 'CERT-', 'STRING', 'Prefijo para el código virtual del certificado', true),
                                                                                  ('SOL_TIEMPO_MAX_PROCESO', 'Tiempo máximo de procesamiento', '15', 'INT', 'Días máximos para procesar una solicitud', true),
                                                                                  ('PAG_MONTO_MINIMO', 'Monto mínimo de pago', '10.00', 'DECIMAL', 'Monto mínimo para registrar un pago', true),
                                                                                  ('NOTIF_EMAIL_HABILITADO', 'Notificaciones por email habilitadas', 'true', 'BOOLEAN', 'Habilita el envío de notificaciones por correo', true),
                                                                                  ('NOTIF_SMS_HABILITADO', 'Notificaciones por SMS habilitadas', 'false', 'BOOLEAN', 'Habilita el envío de notificaciones por SMS', true),
                                                                                  ('SIS_NOMBRE_CORTO', 'Nombre corto del sistema', 'SISCERT', 'STRING', 'Nombre corto del sistema', false),
                                                                                  ('SIS_VERSION', 'Versión del sistema', '1.0.0', 'STRING', 'Versión actual del sistema', false),
                                                                                  ('CERT_LUGAR_EMISION', 'Lugar de emisión por defecto', 'ACORA', 'STRING', 'Lugar de emisión de certificados', true),
                                                                                  ('IA_CONFIANZA_MINIMA', 'Confianza mínima de IA', '0.85', 'DECIMAL', 'Nivel mínimo de confianza para aceptar datos de IA', true);

-- ============================================
-- 16. ESTUDIANTES DE EJEMPLO (OPCIONAL)
-- ============================================
-- Nota: institucion_id se asigna automáticamente

INSERT INTO Estudiante (dni, apellidoPaterno, apellidoMaterno, nombres, fechaNacimiento, sexo) VALUES
    ('70123456', 'QUISPE', 'MAMANI', 'Juan Carlos', '2005-03-15', 'H'),
    ('70234567', 'LOPEZ', 'GUTIERREZ', 'Pedro Luis', '2005-07-22', 'H'),
    ('70345678', 'FLORES', 'RODRIGUEZ', 'Miguel Angel', '2005-11-08', 'H');

-- ============================================
-- 17. MATRÍCULAS DE EJEMPLO (OPCIONAL)
-- ============================================

-- Matrículas para 2024 - Quinto grado (estudiantes próximos a egresar)
INSERT INTO Matricula (
    estudiante_id,
    anioLectivo_id,
    grado_id,
    seccion_id,
    situacionFinal,
    fechaMatricula
)
SELECT
    e.id,
    al.id,
    g.id,
    s.id,
    'APROBADO',
    '2024-03-01'
FROM Estudiante e
         CROSS JOIN AnioLectivo al
         CROSS JOIN Grado g
         CROSS JOIN Seccion s
WHERE al.anio = 2024
  AND g.numero = 5
  AND s.nombre = 'A'
  AND s.grado_id = g.id
  AND s.anioLectivo_id = al.id
    LIMIT 3;

-- ============================================
-- FIN DE SEEDS
-- ============================================

-- Verificar la inserción
DO $$
BEGIN
    RAISE NOTICE '================================================';
    RAISE NOTICE 'SEEDS INSERTADOS CORRECTAMENTE';
    RAISE NOTICE '================================================';
    RAISE NOTICE '';
    RAISE NOTICE 'RESUMEN DE DATOS INICIALES:';
    RAISE NOTICE '';
    RAISE NOTICE 'Institucion: %', (SELECT nombre FROM ConfiguracionInstitucion WHERE activo = true LIMIT 1);
    RAISE NOTICE 'Niveles educativos: %', (SELECT COUNT(*) FROM NivelEducativo);
    RAISE NOTICE 'Grados: %', (SELECT COUNT(*) FROM Grado);
    RAISE NOTICE 'Anios lectivos: %', (SELECT COUNT(*) FROM AnioLectivo);
    RAISE NOTICE 'Areas curriculares: %', (SELECT COUNT(*) FROM AreaCurricular);
    RAISE NOTICE 'Secciones: %', (SELECT COUNT(*) FROM Seccion);
    RAISE NOTICE 'Periodos: %', (SELECT COUNT(*) FROM Periodo);
    RAISE NOTICE 'Roles del sistema: %', (SELECT COUNT(*) FROM Rol);
    RAISE NOTICE 'Permisos: %', (SELECT COUNT(*) FROM Permiso);
    RAISE NOTICE 'Tipos de solicitud: %', (SELECT COUNT(*) FROM TipoSolicitud);
    RAISE NOTICE 'Metodos de pago: %', (SELECT COUNT(*) FROM MetodoPago);
    RAISE NOTICE 'Pasarelas de pago: %', (SELECT COUNT(*) FROM PasarelaPago);
    RAISE NOTICE 'Usuarios: %', (SELECT COUNT(*) FROM Usuario);
    RAISE NOTICE 'Parametros: %', (SELECT COUNT(*) FROM Parametro);
    RAISE NOTICE 'Estudiantes de ejemplo: %', (SELECT COUNT(*) FROM Estudiante);
    RAISE NOTICE 'Matriculas de ejemplo: %', (SELECT COUNT(*) FROM Matricula);
    RAISE NOTICE '';
    RAISE NOTICE 'Base de datos lista para usar';
    RAISE NOTICE '================================================';
END $$;