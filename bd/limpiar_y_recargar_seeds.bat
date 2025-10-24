@echo off
echo ================================================
echo LIMPIANDO Y RECARGANDO SEEDS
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
    pause
    exit /b 1
)

echo Usando: %PSQL_PATH%
echo.

echo [1/2] Limpiando datos existentes...
"%PSQL_PATH%" -U postgres -d certificados_db -f "limpiar_seeds.sql"
if errorlevel 1 goto error

echo.
echo [2/2] Insertando nuevos seeds...
"%PSQL_PATH%" -U postgres -d certificados_db -f "seeds_bd.sql"
if errorlevel 1 goto error

echo.
echo ================================================
echo SEEDS ACTUALIZADOS EXITOSAMENTE!
echo ================================================
echo.
pause
exit /b 0

:error
echo.
echo ERROR: Fallo en la ejecucion
pause
exit /b 1
