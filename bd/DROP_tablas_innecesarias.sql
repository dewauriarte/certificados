-- ============================================
-- ELIMINACIÓN DE TABLAS INNECESARIAS
-- Sistema de Certificados - No requiere matrículas/secciones/periodos
-- ============================================

-- IMPORTANTE: Ejecutar este script CON CUIDADO
-- Se eliminarán las siguientes tablas y sus datos:
-- 1. Nota (depende de Matricula y Periodo)
-- 2. Subsanacion (depende de Matricula)
-- 3. Matricula (depende de Seccion)
-- 4. Periodo (independiente)
-- 5. Seccion (independiente)

-- Primero eliminar columnas de ActaFisica que referencian tablas a eliminar
ALTER TABLE ActaFisica 
    DROP CONSTRAINT IF EXISTS fk_acta_seccion,
    DROP CONSTRAINT IF EXISTS fk_acta_periodo,
    DROP COLUMN IF EXISTS seccion_id,
    DROP COLUMN IF EXISTS periodo_id;

-- Eliminar tablas en orden de dependencias (de dependientes a independientes)

-- 1. Eliminar Nota (depende de Matricula y Periodo)
DROP TABLE IF EXISTS Nota CASCADE;

-- 2. Eliminar Subsanacion (depende de Matricula)
DROP TABLE IF EXISTS Subsanacion CASCADE;

-- 3. Eliminar Matricula (depende de Seccion)
DROP TABLE IF EXISTS Matricula CASCADE;

-- 4. Eliminar Periodo (independiente)
DROP TABLE IF EXISTS Periodo CASCADE;

-- 5. Eliminar Seccion (independiente)
DROP TABLE IF EXISTS Seccion CASCADE;

-- Verificar que las tablas fueron eliminadas
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'matricula') THEN
        RAISE NOTICE 'Tabla Matricula eliminada correctamente';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'seccion') THEN
        RAISE NOTICE 'Tabla Seccion eliminada correctamente';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'periodo') THEN
        RAISE NOTICE 'Tabla Periodo eliminada correctamente';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'nota') THEN
        RAISE NOTICE 'Tabla Nota eliminada correctamente';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'subsanacion') THEN
        RAISE NOTICE 'Tabla Subsanacion eliminada correctamente';
    END IF;
END $$;
