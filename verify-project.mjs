@echo off
setlocal
cd /d "%~dp0"
echo Validando estrutura do projeto...
node verify-project.mjs
if errorlevel 1 pause & exit /b 1
echo.
echo Validacao estrutural concluida.
pause
