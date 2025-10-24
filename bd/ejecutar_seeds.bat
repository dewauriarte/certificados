@echo off
echo ================================================
echo EJECUTANDO SEEDS - DATOS INICIALES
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

echo Ejecutando seeds_bd.sql...
"%PSQL_PATH%" -U postgres -d certificados_db -f "seeds_bd.sql"
if errorlevel 1 goto error

echo.
echo ================================================
echo SEEDS INSERTADOS EXITOSAMENTE!
echo ================================================
echo.
pause
exit /b 0

:error
echo.
echo ERROR: Fallo en la ejecucion del script
echo Por favor, revise los mensajes de error anteriores
pause
exit /b 1
