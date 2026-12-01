@echo off
setlocal
rem VISA - sokafy toy ny application (tsy mila internet)
set "P=%~dp0index.html"
set "U=file:///%P:\=/%"
for %%B in ("%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LocalAppData%\Google\Chrome\Application\chrome.exe") do (
  if exist %%B (
    start "" %%B --app="%U%"
    exit /b
  )
)
start "" "%P%"
