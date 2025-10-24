@echo off
echo ================================================
echo EJECUTANDO MIGRACION DE BASE DE DATOS V2
echo ================================================
echo.

REM Buscar instalacion de PostgreSQL
set PSQL_PATH=
for /d %%i in ("C:\Program Files\PostgreSQL\*") do (
    if exist "%%i\bin\psql.exe" (
        set PSQL_PATH=%%i\bin\psql.exe
        goto :found
    )
)

:found
if "%PSQL_PATH%"=="" (
    echo ERROR: No se encontro la instalacion de PostgreSQL
    echo Por favor, ejecute manualmente los comandos SQL
    pause
    exit /b 1
)

echo Usando: %PSQL_PATH%
echo.

REM Crear la base de datos
echo [1/7] Creando base de datos certificados_db...
"%PSQL_PATH%" -U postgres -f "00_create_database.sql"
if errorlevel 1 goto error

echo.
echo [2/7] Creando funciones requeridas...
"%PSQL_PATH%" -U postgres -d certificados_db -f "00_funciones_requeridas.sql"
if errorlevel 1 goto error

echo.
echo [3/7] Ejecutando 01_schema_optimizado.sql...
"%PSQL_PATH%" -U postgres -d certificados_db -f "01_schema_optimizado.sql"
if errorlevel 1 goto error

echo.
echo [4/7] Ejecutando 02_certificados_usuarios.sql...
"%PSQL_PATH%" -U postgres -d certificados_db -f "02_certificados_usuarios.sql"
if errorlevel 1 goto error

echo.
echo [5/7] Ejecutando 03_foreign_keys.sql...
"%PSQL_PATH%" -U postgres -d certificados_db -f "03_foreign_keys.sql"
if errorlevel 1 goto error

echo.
echo [6/7] Ejecutando 04_indices.sql...
"%PSQL_PATH%" -U postgres -d certificados_db -f "04_indices.sql"
if errorlevel 1 goto error

echo.
echo [7/7] Ejecutando 05_triggers_funciones.sql...
"%PSQL_PATH%" -U postgres -d certificados_db -f "05_triggers_funciones.sql"
if errorlevel 1 goto error

echo.
echo ================================================
echo MIGRACION COMPLETADA EXITOSAMENTE!
echo ================================================
echo.
echo Proximos pasos:
echo   1. cd backend
echo   2. npx prisma db pull
echo   3. npx prisma generate
echo.
pause
exit /b 0

:error
echo.
echo ERROR: Fallo en la ejecucion del script
echo Por favor, revise los mensajes de error anteriores
pause
exit /b 1
