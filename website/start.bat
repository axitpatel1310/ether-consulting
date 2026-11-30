@echo off
setlocal
title AI consulting website
cd /d "%~dp0"

echo.
echo === 1/4  Settings (.env) ===
if not exist ".env" (
  if not exist ".env.example" (
    echo [X] .env.example is missing. Cannot continue.
    goto :fail
  )
  copy /y ".env.example" ".env" >nul
  echo [+] Created .env from .env.example
) else (
  echo [OK] .env found
)

set "ENDPOINT="
for /f "usebackq tokens=1,* delims==" %%a in (`findstr /b /c:"PUBLIC_FORM_ENDPOINT=" ".env"`) do set "ENDPOINT=%%b"
if not defined ENDPOINT (
  echo [X] PUBLIC_FORM_ENDPOINT is not set in .env
  goto :fail
)
echo %ENDPOINT% | findstr /i "PASTE-YOUR" >nul && (
  echo [X] .env still has the placeholder URL. Paste your Apps Script /exec URL into .env
  goto :fail
)
echo [OK] Form endpoint: %ENDPOINT:~0,60%...

echo.
echo === 2/4  Checking the Google Apps Script ===
set "CHECK=%TEMP%\apps-script-check.txt"
curl -sL -m 30 "%ENDPOINT%?status=new" -o "%CHECK%"
findstr /c:"unauthorized" "%CHECK%" >nul && (
  echo [OK] Script is live and protected by the token.
  goto :deps
)
findstr /c:"\"ok\":true" "%CHECK%" >nul && (
  echo [OK] Script is live.
  goto :deps
)
echo     Google's answer was saved to %CHECK% - open it to see what came back.
echo [!] The script did not answer as expected.
echo     - Login page or "You need access": set "Who has access" to Anyone, then deploy a new version.
echo     - Empty or error page: paste Code.gs again, save, Deploy - Manage deployments - Edit - New version.
echo     The site will still start, but the form will fail until this works.
pause

:deps
echo.
echo === 3/4  Packages ===
where npm >nul 2>nul || (
  echo [X] Node.js / npm not found. Install Node.js LTS from https://nodejs.org
  goto :fail
)
if not exist "node_modules" (
  echo [+] Installing packages, this takes a minute...
  call npm install || goto :fail
) else (
  echo [OK] node_modules found
)

echo.
echo === 4/4  Starting the site ===
echo     Home:  http://localhost:4321
echo     Form:  http://localhost:4321/consultation
echo     Stop with Ctrl+C
echo.
start "" "http://localhost:4321/consultation"
call npm run dev
goto :eof

:fail
echo.
echo Fix the problem above, then run start.bat again.
pause
exit /b 1
