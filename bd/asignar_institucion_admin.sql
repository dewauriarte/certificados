-- Script para asignar institución al usuario administrador

-- 1. Verificar si existe una institución activa
SELECT id, nombre, activa FROM ConfiguracionInstitucion WHERE activa = true;

-- 2. Verificar el usuario administrador
SELECT id, username, email FROM Usuario WHERE username = 'administrador' OR username = 'admin';

-- 3. Si no existe la relación, crearla
-- NOTA: Ejecutar esto después de obtener los IDs correctos de los SELECT anteriores

-- Ejemplo (reemplazar con IDs reales):
-- INSERT INTO InstitucionUsuario (institucion_id, usuario_id, esadministrador, activo)
-- SELECT
--     (SELECT id FROM ConfiguracionInstitucion WHERE activa = true LIMIT 1),
--     (SELECT id FROM Usuario WHERE username = 'administrador' LIMIT 1),
--     true,
--     true
-- WHERE NOT EXISTS (
--     SELECT 1 FROM InstitucionUsuario
--     WHERE usuario_id = (SELECT id FROM Usuario WHERE username = 'administrador' LIMIT 1)
-- );
