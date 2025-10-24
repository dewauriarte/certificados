-- Script de verificación de datos para debugging

-- 1. Ver instituciones
SELECT id, nombre, activa FROM ConfiguracionInstitucion;

-- 2. Ver usuarios
SELECT id, username, email, activo, bloqueado FROM Usuario LIMIT 5;

-- 3. Ver relación institución-usuario
SELECT
    iu.id,
    u.username,
    u.email,
    ci.nombre as institucion,
    iu.activo,
    iu.esadministrador
FROM InstitucionUsuario iu
JOIN Usuario u ON u.id = iu.usuario_id
JOIN ConfiguracionInstitucion ci ON ci.id = iu.institucion_id
LIMIT 10;

-- 4. Ver estudiantes
SELECT
    id,
    dni,
    nombrecompleto,
    estado,
    LEFT(institucion_id::text, 8) as inst_id
FROM Estudiante
LIMIT 5;

-- 5. Ver sesiones activas
SELECT
    s.id,
    u.username,
    u.email,
    s.activa,
    s.fechaexpiracion,
    LEFT(s.token, 20) as token_inicio
FROM Sesion s
JOIN Usuario u ON u.id = s.usuario_id
WHERE s.activa = true
ORDER BY s.fechacreacion DESC
LIMIT 5;
