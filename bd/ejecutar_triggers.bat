@echo off
echo ================================================
echo APLICANDO TRIGGERS DE institucion_id
echo ================================================
echo.

REM Configuracion de PostgreSQL
set PGHOST=localhost
set PGPORT=5432
set PGDATABASE=certificados
set PGUSER=postgres

echo Ejecutando triggers...
psql -f "06_triggers_institucion.sql"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ================================================
    echo TRIGGERS APLICADOS EXITOSAMENTE
    echo ================================================
    echo.
    echo Ahora todos los registros nuevos tendran
    echo institucion_id asignado automaticamente
    echo.
) else (
    echo.
    echo ================================================
    echo ERROR AL APLICAR TRIGGERS
    echo ================================================
    echo.
)

pause
