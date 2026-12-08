@echo off
rem Starts Ondari in its own desktop window. The first run sets up a private Python environment
rem and keeps a "Ondari" shortcut with the app icon on your desktop pointing at this copy.
rem Your projects live in %LOCALAPPDATA%\Ondari, not in this folder.
cd /d "%~dp0"

rem The desktop window component (pywebview) installs most reliably on Python 3.13, 3.12 or 3.11.
set PY=
where py >nul 2>nul && (
  py -3.13 -c "1" >nul 2>nul && set PY=py -3.13
  if not defined PY py -3.12 -c "1" >nul 2>nul && set PY=py -3.12
  if not defined PY py -3.11 -c "1" >nul 2>nul && set PY=py -3.11
  if not defined PY set PY=py -3
)
if not defined PY set PY=python

if not exist ".venv\Scripts\pythonw.exe" (
  echo First run: setting up Ondari, this takes a minute...
  %PY% -m venv .venv || goto nopython
  ".venv\Scripts\python.exe" -m pip install --quiet --upgrade pip
)
rem Make sure the desktop window component is there (repairs a previous failed install).
".venv\Scripts\python.exe" -c "import webview, pypdf, qrcode" >nul 2>nul || (
  echo Installing the desktop window component...
  ".venv\Scripts\python.exe" -m pip install --quiet -r requirements.txt
)
rem Still missing? Rebuild the environment once with the preferred Python version.
".venv\Scripts\python.exe" -c "import webview" >nul 2>nul || if not exist ".venv\rebuilt.txt" (
  echo Rebuilding the Python environment with %PY%, one moment...
  rmdir /s /q .venv
  %PY% -m venv .venv || goto nopython
  ".venv\Scripts\python.exe" -m pip install --quiet --upgrade pip
  ".venv\Scripts\python.exe" -m pip install --quiet -r requirements.txt
  echo rebuilt> ".venv\rebuilt.txt"
)

rem Always point the desktop shortcut at THIS copy, so an update is what the shortcut opens.
powershell -NoProfile -Command "$s=(New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop')+'\Ondari.lnk'); $s.TargetPath='%~dp0.venv\Scripts\pythonw.exe'; $s.Arguments='\"%~dp0server.py\"'; $s.WorkingDirectory='%~dp0'; $s.IconLocation='%~dp0app.ico'; $s.Description='Ondari'; $s.Save()" >nul 2>nul

start "" ".venv\Scripts\pythonw.exe" server.py
exit /b 0

:nopython
echo.
echo Python 3.11 to 3.13 is needed: https://www.python.org/downloads/
echo During install, tick "Add python.exe to PATH". Then run this file again.
pause
exit /b 1
