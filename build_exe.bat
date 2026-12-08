@echo off
rem Builds dist\Ondari.exe: a single desktop app you can pin to the taskbar.
rem Your data is kept in %LOCALAPPDATA%\Ondari when running the .exe.
cd /d "%~dp0"
set PY=python
where py >nul 2>nul && set PY=py -3
if not exist ".venv\Scripts\python.exe" %PY% -m venv .venv
".venv\Scripts\python.exe" -m pip install --quiet -r requirements.txt pyinstaller
".venv\Scripts\pyinstaller.exe" --noconfirm --onefile --windowed --name Ondari --icon app.ico --add-data "static;static" --add-data "app.ico;." server.py
echo.
if exist dist\Ondari.exe (echo Built: %cd%\dist\Ondari.exe) else (echo Build failed, see messages above.)
pause
