@echo off
title Cajita de Musica y Carrusel de Cristal - Para Mi Nina Hermosa
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel% equ 0 (
  echo Iniciando La Cajita de Musica y Carrusel de Cristal en el navegador...
  start "" "http://localhost:3000/"
  node server.js
) else (
  echo Abriendo regalo directamente en el navegador...
  start "" "%~dp0index.html"
)
exit
