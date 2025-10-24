-- Script para cambiar el constraint de sexo de ('M', 'H') a ('M', 'F')

-- 1. Eliminar el constraint anterior
ALTER TABLE Estudiante DROP CONSTRAINT IF EXISTS estudiante_sexo_check;

-- 2. Crear el nuevo constraint con M y F
ALTER TABLE Estudiante ADD CONSTRAINT estudiante_sexo_check CHECK (sexo IN ('M', 'F'));

-- 3. Actualizar los valores existentes de 'H' a 'M' (si existen)
UPDATE Estudiante SET sexo = 'M' WHERE sexo = 'H';

-- Verificar
SELECT sexo, COUNT(*) as total
FROM Estudiante
GROUP BY sexo;
