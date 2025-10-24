-- Script para cambiar el constraint de sexo de ('M', 'H') a ('M', 'F')
ALTER TABLE "estudiante" DROP CONSTRAINT IF EXISTS "estudiante_sexo_check";
ALTER TABLE "estudiante" ADD CONSTRAINT "estudiante_sexo_check" CHECK (sexo IN ('M', 'F'));
