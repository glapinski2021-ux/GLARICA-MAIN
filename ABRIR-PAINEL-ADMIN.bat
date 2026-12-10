@echo off
setlocal
cd /d "%~dp0"
title GLARICA - Painel administrativo local
where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo Node.js/npm nao encontrado.
  pause
  exit /b 1
)
call npm.cmd run build
if errorlevel 1 (
  echo Falha na compilacao.
  pause
  exit /b 1
)
echo.
echo Abra http://localhost:4173/#admin no navegador.
echo Entre com a conta Google principal. Nao cadastre programas.
echo Para encerrar o servidor, pressione Ctrl+C.
echo.
call npm.cmd run preview -- --host localhost --port 4173 --strictPort
