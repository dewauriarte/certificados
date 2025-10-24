-- Script para asignar institución al usuario administrador automáticamente

DO $$
DECLARE
    v_institucion_id UUID;
    v_usuario_id UUID;
    v_exists INTEGER;
BEGIN
    -- Obtener la primera institución activa
    SELECT id INTO v_institucion_id
    FROM ConfiguracionInstitucion
    WHERE activa = true
    LIMIT 1;

    -- Obtener el usuario administrador (probar varios usernames comunes)
    SELECT id INTO v_usuario_id
    FROM Usuario
    WHERE username IN ('administrador', 'admin', 'administrator')
       OR email LIKE '%admin%'
    LIMIT 1;

    -- Verificar si ya existe la relación
    SELECT COUNT(*) INTO v_exists
    FROM InstitucionUsuario
    WHERE institucion_id = v_institucion_id
      AND usuario_id = v_usuario_id;

    -- Crear la relación si no existe
    IF v_exists = 0 AND v_institucion_id IS NOT NULL AND v_usuario_id IS NOT NULL THEN
        INSERT INTO InstitucionUsuario (institucion_id, usuario_id, esadministrador, activo)
        VALUES (v_institucion_id, v_usuario_id, true, true);

        RAISE NOTICE 'Institución asignada exitosamente al usuario administrador';
    ELSIF v_exists > 0 THEN
        RAISE NOTICE 'El usuario ya tiene una institución asignada';
    ELSIF v_institucion_id IS NULL THEN
        RAISE NOTICE 'ERROR: No se encontró una institución activa';
    ELSIF v_usuario_id IS NULL THEN
        RAISE NOTICE 'ERROR: No se encontró el usuario administrador';
    END IF;

    -- Mostrar el resultado
    RAISE NOTICE 'Usuario ID: %', v_usuario_id;
    RAISE NOTICE 'Institución ID: %', v_institucion_id;
END $$;

-- Verificar el resultado
SELECT
    u.username,
    u.email,
    ci.nombre as institucion,
    iu.esadministrador,
    iu.activo
FROM InstitucionUsuario iu
JOIN Usuario u ON u.id = iu.usuario_id
JOIN ConfiguracionInstitucion ci ON ci.id = iu.institucion_id
WHERE u.username IN ('administrador', 'admin', 'administrator')
   OR u.email LIKE '%admin%';
