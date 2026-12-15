@echo off
REM ============================================================
REM  Deliver UsrAshMain + UsrAsh from DEV (asha) to PROD (prod)
REM  Builds both packages from the Git workspace (dev runs in
REM  file design mode, so these files ARE dev's packages), bundles
REM  them into one zip and installs it on prod. Prod resolves the
REM  order itself (UsrAsh depends on UsrAshMain).
REM  UsrAshMain requires Customer 360 (must already be on prod).
REM
REM  Note: the video uses "clio deploy-application". On this
REM  Creatio 10.2 Studio build it times out (no SysInstalledApp
REM  .Aliases column), so this script packs and installs instead.
REM
REM  Tip: low RAM? Stop dev first (Stop-WebAppPool Asha).
REM ============================================================
setlocal
set WS=C:\Creatio Software\Workspace\UsrAsh\packages
set OUT=%USERPROFILE%\Downloads\CreatioDeliveries
for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd_HH.mm.ss"') do set TS=%%i
set STAGE=%TEMP%\AshaDelivery_%TS%
if not exist "%OUT%" mkdir "%OUT%"
mkdir "%STAGE%"

echo [1/3] Packing UsrAshMain and UsrAsh from the workspace...
clio generate-pkg-zip "%WS%\UsrAshMain" -d "%STAGE%\UsrAshMain.gz" || goto :error
clio generate-pkg-zip "%WS%\UsrAsh" -d "%STAGE%\UsrAsh.gz" || goto :error
powershell -NoProfile -Command "Compress-Archive -Path '%STAGE%\*.gz' -DestinationPath '%OUT%\AshaDelivery_%TS%.zip'" || goto :error

echo [2/3] Waking up prod (first start after idle can take several minutes)...
powershell -NoProfile -Command "for($i=0;$i -lt 10;$i++){try{Invoke-WebRequest http://localhost:8080/0/ping -UseBasicParsing -TimeoutSec 120 | Out-Null; exit 0}catch{Start-Sleep 10}}; exit 1" || goto :error

echo [3/3] Installing AshaDelivery_%TS%.zip on prod...
clio push-pkg "%OUT%\AshaDelivery_%TS%.zip" -e prod || goto :error

echo.
echo Delivered AshaDelivery_%TS%.zip (UsrAshMain + UsrAsh) to prod.
rmdir /s /q "%STAGE%"
exit /b 0

:error
echo.
echo DELIVERY FAILED - see messages above.
exit /b 1
