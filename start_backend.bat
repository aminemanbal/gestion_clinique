@echo off
echo Demarrage du serveur Django...
cd /d "%~dp0"
python manage.py runserver
pause
